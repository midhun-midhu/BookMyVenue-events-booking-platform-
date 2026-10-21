from rest_framework import serializers
from .models import Venue, Amenity

class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = "__all__"


class VenueSerializer(serializers.ModelSerializer):
    amenities = AmenitySerializer(many=True, read_only=True)
    amenity_ids = serializers.PrimaryKeyRelatedField(
        queryset=Amenity.objects.all(),
        many=True,
        write_only=True,
        source="amenities"
    )
    owner_name = serializers.CharField(
        source="owner.username",
        read_only=True
    )
    class Meta:
        model = Venue
        fields = "__all__"
        read_only_fields = ["owner", "status", "created_at"]