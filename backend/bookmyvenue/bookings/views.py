from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import stripe

from .models import Booking,TimeSlot
from Payments.models import Payment
from .serializers import BookingSerializer
from django.shortcuts import get_object_or_404


stripe.api_key = settings.STRIPE_SECRET_KEY


# GET Logged-in User Bookings
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_bookings(request):

    print("USER:", request.user)
    print("AUTH:", request.META.get("HTTP_AUTHORIZATION"))

    bookings = Booking.objects.filter(user=request.user).order_by("-created_at")

    serializer = BookingSerializer(bookings, many=True)

    return Response(serializer.data)


# CREATE Booking
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_booking(request):

    print("USER:", request.user)
    print("DATA:", request.data)

    serializer = BookingSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save(user=request.user)
        

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED,
        )
    
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST,
    )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_payment_intent(request):

    try:

        booking_id = request.data.get("booking_id")

        if not booking_id:
            return Response(
                {
                    "error": "booking_id is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        booking = get_object_or_404(
            Booking,
            id=booking_id,
            user=request.user
        )

        amount = int(
            booking.total_amount * 100
        )

        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency="inr",
            metadata={
                "booking_id": str(booking.id)
            }
        )

        return Response({
            "client_secret": intent.client_secret,
            "payment_intent_id": intent.id
        })

    except Exception as e:

        print("STRIPE ERROR:", str(e))

        return Response(
            {
                "error": str(e)
            },
            status=status.HTTP_400_BAD_REQUEST
        )




@api_view(["GET"])
@permission_classes([IsAuthenticated])
def booking_details(request, id):

    print("===== BOOKING DETAILS VIEW =====")
    print("Requested ID:", id)
    print("Logged User:", request.user.id)

    booking = get_object_or_404(
        Booking,
        id=id,
        user=request.user
    )

    serializer = BookingSerializer(booking)
    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def cancel_booking(request, id):

    booking = get_object_or_404(
        Booking,
        id=id,
        user=request.user
    )

    booking.status = "CANCELLED"
    booking.save()

    serializer = BookingSerializer(booking)

    return Response(serializer.data)


@api_view(["POST"])
def check_availability(request):

    venue = request.data.get("venue")
    booking_date = request.data.get("booking_date")
    time_slot = request.data.get("time_slot")

    booking_exists = Booking.objects.filter(
        venue_id=venue,
        booking_date=booking_date,
        time_slot_id=time_slot,
    ).exclude(
        status="CANCELLED"
    ).exists()

    return Response({
        "available": not booking_exists
    })


@api_view(["GET"])
def get_time_slots(request):

    time_slots = TimeSlot.objects.all()

    data = [
        {
            "id": slot.id,
            "name": slot.name,
            "start_time": slot.start_time,
            "end_time": slot.end_time,
        }
        for slot in time_slots
    ]

    return Response(data)


# owner

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def owner_bookings(request):

    bookings = Booking.objects.filter(
        venue__owner=request.user
    ).order_by("-created_at")

    serializer = BookingSerializer(
        bookings,
        many=True
    )

    return Response(serializer.data)   




@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def accept_booking(request, id):

    booking = get_object_or_404(
        Booking,
        id=id,
        venue__owner=request.user
    )

    if booking.status != "PENDING":
        return Response(
            {
                "message": "Only pending bookings can be accepted."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    booking.status = "ACCEPTED"
    booking.save()

    serializer = BookingSerializer(booking)

    return Response(serializer.data)



@api_view(["PATCH"])
@permission_classes([IsAuthenticated])
def reject_booking(request, id):

    booking = get_object_or_404(
        Booking,
        id=id,
        venue__owner=request.user
    )

    # Only pending bookings can be rejected
    if booking.status != "PENDING":
        return Response(
            {
                "message": "Only pending bookings can be rejected."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # Find payment for this booking
    try:
        payment = Payment.objects.get(
            booking=booking
        )
    except Payment.DoesNotExist:

        # No payment found, so just reject booking
        booking.status = "REJECTED"
        booking.save()

        return Response(
            BookingSerializer(booking).data
        )

    try:

        # Refund only if payment was successfully paid
        if payment.payment_status == "SUCCEEDED":

            refund = stripe.Refund.create(
                payment_intent=payment.transaction_id
            )

            print("REFUND ID:", refund.id)
            print("REFUND STATUS:", refund.status)

            if refund.status == "succeeded":

                payment.payment_status = "REFUNDED"
                payment.save()

            else:

                payment.payment_status = "REFUND_PENDING"
                payment.save()

        # Reject booking
        booking.status = "REJECTED"
        booking.save()

        return Response({
            "message": "Booking rejected successfully.",
            "booking": BookingSerializer(booking).data,
            "payment_status": payment.payment_status,
        })

    except stripe.error.StripeError as e:

        print("STRIPE REFUND ERROR:", str(e))

        return Response(
            {
                "message": "Booking was not rejected because the refund failed.",
                "error": str(e),
            },
            status=status.HTTP_400_BAD_REQUEST
        )



# admin side API...

@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_all_bookings(request):

    bookings = Booking.objects.all().order_by("-created_at")
    serializer = BookingSerializer(bookings, many=True)

    return Response(serializer.data)



@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_booking_detail(request, id):

    booking = get_object_or_404(
        Booking,
        id=id
    )

    serializer = BookingSerializer(booking)

    return Response(serializer.data)