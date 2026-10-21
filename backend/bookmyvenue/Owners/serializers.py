from django.contrib.auth.models import User
from rest_framework import serializers

from .models import OwnerProfile


class OwnerProfileSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source="user.username",
        read_only=True
    )

    first_name = serializers.CharField(
        source="user.first_name",
        read_only=True
    )

    last_name = serializers.CharField(
        source="user.last_name",
        read_only=True
    )

    email = serializers.EmailField(
        source="user.email",
        read_only=True
    )

    class Meta:

        model = OwnerProfile

        fields = [
            "username",
            "first_name",
            "last_name",
            "email",
            "business_name",
            "phone",
            "address",
            "profile_image",
            "is_owner",
            "is_approved",
        ]

        read_only_fields = [
            "username",
            "first_name",
            "last_name",
            "email",
            "is_owner",
            "is_approved",
        ]


# ==================================
# ADMIN USER SERIALIZER
# ==================================

class AdminUserSerializer(serializers.ModelSerializer):

    is_owner = serializers.SerializerMethodField()
    is_approved_owner = serializers.SerializerMethodField()

    class Meta:

        model = User

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "is_active",
            "is_staff",
            "is_superuser",
            "is_owner",
            "is_approved_owner",
        ]

        read_only_fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "is_active",
            "is_staff",
            "is_superuser",
            "is_owner",
            "is_approved_owner",
        ]

    def get_is_owner(self, obj):

        return OwnerProfile.objects.filter(
            user=obj
        ).exists()

    def get_is_approved_owner(self, obj):

        owner = OwnerProfile.objects.filter(
            user=obj
        ).first()

        if owner:
            return owner.is_approved

        return False