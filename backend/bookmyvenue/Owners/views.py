from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from rest_framework.response import Response
from rest_framework import status

from django.shortcuts import get_object_or_404

from .models import OwnerProfile
from bookings.models import Booking
from venues.models import Venue
from Payments.models import Payment
from django.db.models import Sum,Count
from django.db.models.functions import TruncMonth


from .serializers import OwnerProfileSerializer, AdminUserSerializer
from django.contrib.auth.models import User


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def become_owner(request):

    print("Logged in user:", request.user)

    owner_exists = OwnerProfile.objects.filter(user=request.user).exists()

    print("Owner Exists:", owner_exists)

    if owner_exists:
        return Response(
            {"message": "You are already an owner."},
            status=status.HTTP_400_BAD_REQUEST
        )

    serializer = OwnerProfileSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(user=request.user)

        return Response(
            {"message": "Owner profile created successfully."},
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=400)




@api_view(["GET"])
@permission_classes([IsAuthenticated])
def owner_profile(request):

    owner = get_object_or_404(
        OwnerProfile,
        user=request.user
    )

    serializer = OwnerProfileSerializer(owner)

    return Response(serializer.data)





@api_view(["GET"])
@permission_classes([IsAuthenticated])
def owner_dashboard(request):

    owner = OwnerProfile.objects.filter(
        user=request.user,
        is_approved=True
    ).first()

    if owner is None:
        return Response(
            {"message": "Access denied"},
            status=403
        )

    return Response({"message": "Welcome Owner"})



# Admin side API----------   


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_profile(request):

    return Response({
        "id": request.user.id,
        "username": request.user.username,
        "email": request.user.email,
        "first_name": request.user.first_name,
        "last_name": request.user.last_name,
        "is_staff": request.user.is_staff,
        "is_superuser": request.user.is_superuser,
    })


@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_users(request):

    users = User.objects.all().order_by("-date_joined")

    serializer = AdminUserSerializer(
        users,
        many=True
    )

    return Response(serializer.data)



@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_dashboard(request):

    # Users
    total_users = User.objects.count()

    # Owners
    total_owners = OwnerProfile.objects.filter(
        is_owner=True
    ).count()

    # Venues
    total_venues = Venue.objects.count()

    pending_approvals = Venue.objects.filter(
        status="PENDING"
    ).count()

    # Bookings
    total_bookings = Booking.objects.count()

    pending_bookings = Booking.objects.filter(
        status="PENDING"
    ).count()

    accepted_bookings = Booking.objects.filter(
        status="ACCEPTED"
    ).count()

    rejected_bookings = Booking.objects.filter(
        status="REJECTED"
    ).count()

    cancelled_bookings = Booking.objects.filter(
        status="CANCELLED"
    ).count()

    # Payments
    total_successful_payments = Payment.objects.filter(
        payment_status="SUCCEEDED"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0

    # Revenue from accepted bookings only
    confirmed_revenue = Payment.objects.filter(
        payment_status="SUCCEEDED",
        booking__status="ACCEPTED"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0

    # Successful payments attached to pending bookings
    pending_payment_value = Payment.objects.filter(
        payment_status="SUCCEEDED",
        booking__status="PENDING"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0

    return Response({

        "total_users": total_users,

        "total_owners": total_owners,

        "total_venues": total_venues,

        "pending_approvals": pending_approvals,

        "total_bookings": total_bookings,

        "pending_bookings": pending_bookings,

        "accepted_bookings": accepted_bookings,

        "rejected_bookings": rejected_bookings,

        "cancelled_bookings": cancelled_bookings,

        "successful_payments": total_successful_payments,

        "confirmed_revenue": confirmed_revenue,

        "pending_payment_value": pending_payment_value,
    })




@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_analytics(request):

    # =========================
    # BASIC COUNTS
    # =========================

    total_users = User.objects.count()

    total_owners = OwnerProfile.objects.filter(
        is_owner=True
    ).count()

    total_venues = Venue.objects.count()

    approved_venues = Venue.objects.filter(
        status="APPROVED"
    ).count()

    pending_venues = Venue.objects.filter(
        status="PENDING"
    ).count()

    rejected_venues = Venue.objects.filter(
        status="REJECTED"
    ).count()


    # =========================
    # BOOKINGS
    # =========================

    total_bookings = Booking.objects.count()

    pending_bookings = Booking.objects.filter(
        status="PENDING"
    ).count()

    accepted_bookings = Booking.objects.filter(
        status="ACCEPTED"
    ).count()

    rejected_bookings = Booking.objects.filter(
        status="REJECTED"
    ).count()

    cancelled_bookings = Booking.objects.filter(
        status="CANCELLED"
    ).count()


    # =========================
    # PAYMENTS
    # =========================

    successful_payments = Payment.objects.filter(
        payment_status="SUCCEEDED"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0


    confirmed_revenue = Payment.objects.filter(
        payment_status="SUCCEEDED",
        booking__status="ACCEPTED"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0


    pending_payment_value = Payment.objects.filter(
        payment_status="SUCCEEDED",
        booking__status="PENDING"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0


    refunded_amount = Payment.objects.filter(
        payment_status="REFUNDED"
    ).aggregate(
        total=Sum("amount")
    )["total"] or 0


    # =========================
    # BOOKING STATUS CHART
    # =========================

    booking_status = [
        {
            "name": "Pending",
            "value": pending_bookings
        },
        {
            "name": "Accepted",
            "value": accepted_bookings
        },
        {
            "name": "Rejected",
            "value": rejected_bookings
        },
        {
            "name": "Cancelled",
            "value": cancelled_bookings
        },
    ]


    # =========================
    # VENUE STATUS CHART
    # =========================

    venue_status = [
        {
            "name": "Approved",
            "value": approved_venues
        },
        {
            "name": "Pending",
            "value": pending_venues
        },
        {
            "name": "Rejected",
            "value": rejected_venues
        },
    ]


    # =========================
    # MONTHLY BOOKINGS
    # =========================

    monthly_bookings_query = (
        Booking.objects
        .annotate(month=TruncMonth("created_at"))
        .values("month")
        .annotate(total=Count("id"))
        .order_by("month")
    )

    monthly_bookings = []

    for item in monthly_bookings_query:

        monthly_bookings.append({
            "month": item["month"].strftime("%b %Y"),
            "total": item["total"],
        })


    # =========================
    # MONTHLY REVENUE
    # =========================

    monthly_revenue_query = (
        Payment.objects
        .filter(
            payment_status="SUCCEEDED",
            booking__status="ACCEPTED"
        )
        .annotate(month=TruncMonth("created_at"))
        .values("month")
        .annotate(total=Sum("amount"))
        .order_by("month")
    )

    monthly_revenue = []

    for item in monthly_revenue_query:

        monthly_revenue.append({
            "month": item["month"].strftime("%b %Y"),
            "total": float(item["total"] or 0),
        })


    # =========================
    # TOP VENUES
    # =========================

    top_venues_query = (
        Booking.objects
        .filter(status="ACCEPTED")
        .values(
            "venue__name"
        )
        .annotate(
            total_bookings=Count("id")
        )
        .order_by("-total_bookings")[:5]
    )

    top_venues = []

    for item in top_venues_query:

        top_venues.append({
            "venue_name": item["venue__name"],
            "total_bookings": item["total_bookings"],
        })


    # =========================
    # RESPONSE
    # =========================

    return Response({

        "summary": {

            "total_users": total_users,

            "total_owners": total_owners,

            "total_venues": total_venues,

            "total_bookings": total_bookings,

            "successful_payments": float(
                successful_payments
            ),

            "confirmed_revenue": float(
                confirmed_revenue
            ),

            "pending_payment_value": float(
                pending_payment_value
            ),

            "refunded_amount": float(
                refunded_amount
            ),
        },

        "bookings": {
            "total": total_bookings,
            "pending": pending_bookings,
            "accepted": accepted_bookings,
            "rejected": rejected_bookings,
            "cancelled": cancelled_bookings,
        },

        "venues": {
            "total": total_venues,
            "approved": approved_venues,
            "pending": pending_venues,
            "rejected": rejected_venues,
        },

        "booking_status": booking_status,

        "venue_status": venue_status,

        "monthly_bookings": monthly_bookings,

        "monthly_revenue": monthly_revenue,

        "top_venues": top_venues,
    })