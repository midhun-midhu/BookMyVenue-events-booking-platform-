from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):

    customer_name = serializers.CharField(
        source="booking.user.username",
        read_only=True
    )

    venue_name = serializers.CharField(
        source="booking.venue.name",
        read_only=True
    )

    venue_id = serializers.IntegerField(
        source="booking.venue_id",
        read_only=True
    )

    class Meta:
        model = Review
        fields = [
            "id",
            "booking",
            "venue_id",
            "venue_name",
            "customer_name",
            "rating",
            "comment",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "booking",
            "venue_id",
            "venue_name",
            "customer_name",
            "created_at",
            "updated_at",
        ]

    def validate_comment(self, value):
        if not value.strip():
            raise serializers.ValidationError(
                "Review comment cannot be empty."
            )

        return value.strip()