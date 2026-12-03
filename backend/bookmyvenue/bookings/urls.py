from django.urls import path

from .views import (
    create_booking,
    create_payment_intent,
    get_bookings,
    complete_booking,
    booking_details,
    cancel_booking,
    check_availability,
    get_time_slots,
    owner_bookings,
    accept_booking,
    reject_booking,
    admin_all_bookings,
    admin_booking_detail,
)

urlpatterns = [

    # Customer
    path("create/", create_booking),
    path(
        "create-payment-intent/",
        create_payment_intent,
        name="create-payment-intent"
    ),
    path("get-bookings/", get_bookings, name="get_bookings"),
    path(
        "booking-details/<int:id>/",
        booking_details,
        name="booking_details"
    ),
    path(
        "cancel-booking/<int:id>/",
        cancel_booking,
        name="cancel_booking"
    ),
    path(
        "check-availability/",
        check_availability,
        name="check_availability"
    ),
    path("time-slots/", get_time_slots),

    # Owner
    path("owner/bookings/", owner_bookings, name="owner_bookings"),
    path(
        "owner/bookings/<int:id>/accept/",
        accept_booking,
        name="accept_booking"
    ),
    path(
        "owner/bookings/<int:id>/reject/",
        reject_booking,
        name="reject_booking"
    ),
    path(
        "owner/bookings/<int:id>/complete/",
        complete_booking,
        name="complete-booking"
    ),

    # Admin
    path("admin/all/", admin_all_bookings, name="admin_all_bookings"),
    path("admin/<int:id>/", admin_booking_detail, name="admin_booking_detail"),
]