from rest_framework import serializers

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):

    booking_id = serializers.IntegerField(
        source="booking.id",
        read_only=True
    )

    customer_name = serializers.CharField(
        source="booking.user.username",
        read_only=True
    )

    venue_name = serializers.CharField(
        source="booking.venue.name",
        read_only=True
    )

    owner_name = serializers.CharField(
        source="booking.venue.owner.username",
        read_only=True
    )

    booking_date = serializers.DateField(
        source="booking.booking_date",
        read_only=True
    )

    time_slot_name = serializers.CharField(
        source="booking.time_slot.name",
        read_only=True
    )

    class Meta:
        model = Payment

        fields = [
            "id",
            "booking",
            "booking_id",
            "customer_name",
            "venue_name",
            "owner_name",
            "booking_date",
            "time_slot_name",
            "amount",
            "transaction_id",
            "payment_status",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "booking_id",
            "customer_name",
            "venue_name",
            "owner_name",
            "booking_date",
            "time_slot_name",
            "created_at",
        ]