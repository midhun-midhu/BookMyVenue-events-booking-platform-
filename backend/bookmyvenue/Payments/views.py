from rest_framework.decorators import api_view,permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated,IsAdminUser

from django.conf import settings
from django.shortcuts import get_object_or_404

import stripe

from bookings.models import Booking

from .models import Payment
from .serializers import PaymentSerializer
from rest_framework import status


stripe.api_key = settings.STRIPE_SECRET_KEY

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_payment_intent(request):

    try:
        booking_id = request.data.get("booking_id")

        booking = get_object_or_404(
            Booking,
            id=booking_id,
            user=request.user
        )

        amount = int(booking.total_amount * 100)

        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency="inr",
            metadata={
                "booking_id": str(booking.id),
            }
        )

        return Response({
            "client_secret": intent.client_secret,
            "payment_intent_id": intent.id,
        })

    except Exception as e:

        return Response(
            {"error": str(e)},
            status=status.HTTP_400_BAD_REQUEST
        )


# admin side API -----------


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_all_payments(request):

    payments = Payment.objects.select_related(
        "booking",
        "booking__user",
        "booking__venue",
        "booking__venue__owner",
        "booking__time_slot",
    ).order_by("-created_at")

    serializer = PaymentSerializer(
        payments,
        many=True
    )

    return Response(serializer.data)




@api_view(["POST"])
@permission_classes([IsAuthenticated])
def save_successful_payment(request):

    booking_id = request.data.get("booking_id")
    payment_intent_id = request.data.get("payment_intent_id")

    if not booking_id or not payment_intent_id:
        return Response(
            {
                "error": "booking_id and payment_intent_id are required."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    booking = get_object_or_404(
        Booking,
        id=booking_id,
        user=request.user
    )

    try:

        payment_intent = stripe.PaymentIntent.retrieve(
            payment_intent_id
        )

        # Verify Stripe payment succeeded
        if payment_intent.status != "succeeded":
            return Response(
                {
                    "error": "Payment has not succeeded.",
                    "stripe_status": payment_intent.status
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Verify Stripe amount matches booking amount
        expected_amount = int(
            booking.total_amount * 100
        )

        if payment_intent.amount != expected_amount:
            return Response(
                {
                    "error": "Payment amount does not match booking amount."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Create or update Payment record
        payment, created = Payment.objects.update_or_create(
            booking=booking,
            defaults={
                "amount": booking.total_amount,
                "transaction_id": payment_intent.id,
                "payment_status": "SUCCEEDED",
            }
        )

        serializer = PaymentSerializer(payment)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED if created
            else status.HTTP_200_OK
        )

    except stripe.error.StripeError as e:

        return Response(
            {
                "error": str(e)
            },
            status=status.HTTP_400_BAD_REQUEST
        )