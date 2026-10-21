from django.db import models
from django.contrib.auth.models import User


class OwnerProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    business_name = models.CharField(
        max_length=200
    )

    phone = models.CharField(
        max_length=15
    )

    address = models.TextField()

    profile_image = models.ImageField(
        upload_to="owners/",
        blank=True,
        null=True
    )

    is_owner = models.BooleanField(
        default=False
    )

    is_approved = models.BooleanField(
        default=False
    )

    def __str__(self):
        return self.business_name