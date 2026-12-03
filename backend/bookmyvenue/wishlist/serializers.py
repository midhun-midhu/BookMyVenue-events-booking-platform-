from rest_framework import serializers
from .models import WishlistItem


class WishlistItemSerializer(serializers.ModelSerializer):
    venue_name = serializers.CharField(
        source="venue.name",
        read_only=True
    )

    venue_location = serializers.CharField(
        source="venue.location",
        read_only=True
    )

    venue_price = serializers.DecimalField(
        source="venue.price",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    venue_image = serializers.SerializerMethodField()

    def get_venue_image(self, obj):
        image = obj.venue.image

        if not image:
            return None

        try:
            image_url = image.url
        except (ValueError, AttributeError):
            return None

        request = self.context.get("request")

        if request:
            return request.build_absolute_uri(image_url)

        return image_url

    class Meta:
        model = WishlistItem
        fields = [
            "id",
            "venue",
            "venue_name",
            "venue_location",
            "venue_price",
            "venue_image",  # Important: include this field
            "created_at",
        ]