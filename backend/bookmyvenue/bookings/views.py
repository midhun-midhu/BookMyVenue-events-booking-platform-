from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import stripe

from .models import Booking,TimeSlot
from datetime import datetime
from Payments.models import Payment
from .serializers import BookingSerializer
from django.shortcuts import get_object_or_404

from django.db import transaction
from django.utils import timezone
from django.utils.dateparse import parse_date

from venues.models import Venue

stripe.api_key = settings.STRIPE_SECRET_KEY


# GET Logged-in User Bookings
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_bookings(request):


    bookings = Booking.objects.filter(user=request.user).order_by("-created_at")

    serializer = BookingSerializer(bookings, many=True)

    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_booking(request):
    serializer = BookingSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    validated_data = serializer.validated_data

    venue = validated_data["venue"]
    time_slot = validated_data["time_slot"]
    booking_date = validated_data["booking_date"]
    guest_count = validated_data["guest_count"]

    # Reject past dates.
    if booking_date < timezone.localdate():
        return Response(
            {"error": "Booking date cannot be in the past."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Only approved venues can be booked.
    if venue.status != "APPROVED":
        return Response(
            {"error": "This venue is not available for booking."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Validate guest capacity.
    if guest_count < 1 or guest_count > venue.capacity:
        return Response(
            {
                "error": (
                    f"Guest count must be between 1 and "
                    f"{venue.capacity}."
                )
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # Serialize booking creation for the same venue.
    # This assumes your project uses a database that supports
    # SELECT FOR UPDATE, such as PostgreSQL.
    with transaction.atomic():

        locked_venue = get_object_or_404(
            Venue.objects.select_for_update(),
            id=venue.id,
            status="APPROVED"
        )

        booking_exists = Booking.objects.filter(
            venue=locked_venue,
            booking_date=booking_date,
            time_slot=time_slot,
            status__in=["PENDING", "ACCEPTED"]
        ).exists()

        if booking_exists:
            return Response(
                {
                    "available": False,
                    "error": (
                        "This time slot is no longer available. "
                        "Please choose another slot."
                    )
                },
                status=status.HTTP_409_CONFLICT
            )

        booking = serializer.save(
            user=request.user,
            venue=locked_venue
        )

    return Response(
        BookingSerializer(booking).data,
        status=status.HTTP_201_CREATED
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

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def complete_booking(request, id):

    booking = get_object_or_404(
        Booking.objects.select_related("venue", "time_slot"),
        id=id
    )

    # Only the venue owner can complete this booking.
    if booking.venue.owner_id != request.user.id:
        return Response(
            {"error": "You are not allowed to complete this booking."},
            status=status.HTTP_403_FORBIDDEN
        )

    # Only accepted bookings can be completed.
    if booking.status != Booking.Status.ACCEPTED:
        return Response(
            {"error": "Only accepted bookings can be completed."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Check whether the booked event has finished.
    event_end = datetime.combine(
        booking.booking_date,
        booking.time_slot.end_time
    )

    event_end = timezone.make_aware(
        event_end,
        timezone.get_current_timezone()
    )

    if timezone.now() < event_end:
        return Response(
            {"error": "The event has not finished yet."},
            status=status.HTTP_400_BAD_REQUEST
        )

    booking.status = Booking.Status.COMPLETED
    booking.save(update_fields=["status"])

    return Response({
        "message": "Booking completed successfully.",
        "booking_id": booking.id,
        "status": booking.status
    })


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
    venue_id = request.data.get("venue")
    booking_date_raw = request.data.get("booking_date")
    time_slot_id = request.data.get("time_slot")

    # Validate required fields
    if not venue_id or not booking_date_raw or not time_slot_id:
        return Response(
            {
                "error": "Venue, booking date, and time slot are required."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # Validate IDs
    try:
        venue_id = int(venue_id)
        time_slot_id = int(time_slot_id)
    except (TypeError, ValueError):
        return Response(
            {"error": "Invalid venue or time slot ID."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Validate date format
    booking_date = parse_date(str(booking_date_raw))

    if booking_date is None:
        return Response(
            {"error": "Invalid booking date. Use YYYY-MM-DD."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if booking_date < timezone.localdate():
        return Response(
            {"error": "Booking date cannot be in the past."},
            status=status.HTTP_400_BAD_REQUEST
        )

    # Only publicly approved venues can be booked.
    venue = get_object_or_404(
        Venue,
        id=venue_id,
        status="APPROVED"
    )

    # Validate the selected time slot.
    get_object_or_404(TimeSlot, id=time_slot_id)

    # Pending and accepted bookings occupy the slot.
    booking_exists = Booking.objects.filter(
        venue=venue,
        booking_date=booking_date,
        time_slot_id=time_slot_id,
        status__in=["PENDING", "ACCEPTED"]
    ).exists()

    return Response({
        "venue": venue.id,
        "booking_date": booking_date.isoformat(),
        "time_slot": time_slot_id,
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