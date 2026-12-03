from django.shortcuts import get_object_or_404
from django.db.models import Avg

from rest_framework.decorators import (
    api_view,
    permission_classes
)
from rest_framework.permissions import (
    IsAuthenticated,
    AllowAny
)
from rest_framework.response import Response
from rest_framework import status

from bookings.models import Booking
from venues.models import Venue

from .models import Review
from .serializers import ReviewSerializer


# --------------------------------
# 1. GET REVIEWS FOR A VENUE
# --------------------------------

@api_view(["GET"])
@permission_classes([AllowAny])
def venue_reviews(request, venue_id):

    venue = get_object_or_404(Venue, id=venue_id)

    reviews = Review.objects.filter(
        booking__venue=venue,
        booking__status="COMPLETED"
    ).select_related(
        "booking__user",
        "booking__venue"
    ).order_by("-created_at")

    total_reviews = reviews.count()

    average_rating = reviews.aggregate(
        average=Avg("rating")
    )["average"] or 0

    serializer = ReviewSerializer(
        reviews,
        many=True
    )

    return Response({
        "venue_id": venue.id,
        "venue_name": venue.name,
        "average_rating": round(average_rating, 1),
        "total_reviews": total_reviews,
        "reviews": serializer.data
    })


# --------------------------------
# 2. CREATE A REVIEW
# --------------------------------

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_review(request):

    booking_id = request.data.get("booking")

    if not booking_id:
        return Response(
            {"error": "Booking ID is required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    booking = get_object_or_404(
        Booking,
        id=booking_id,
        user=request.user
    )

    # Only completed bookings can be reviewed.
    if booking.status != "COMPLETED":
        return Response(
            {
                "error": "You can review this venue only after your booking is completed."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # One review per booking.
    if Review.objects.filter(booking=booking).exists():
        return Response(
            {"error": "You have already reviewed this booking."},
            status=status.HTTP_400_BAD_REQUEST
        )

    serializer = ReviewSerializer(
        data=request.data
    )

    if serializer.is_valid():
        serializer.save(booking=booking)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# --------------------------------
# 3. UPDATE OR DELETE YOUR REVIEW
# --------------------------------

@api_view(["PATCH", "PUT", "DELETE"])
@permission_classes([IsAuthenticated])
def review_detail(request, pk):

    review = get_object_or_404(
        Review.objects.select_related("booking"),
        id=pk,
        booking__user=request.user
    )

    if request.method == "DELETE":

        review.delete()

        return Response(
            {"message": "Review deleted successfully."},
            status=status.HTTP_200_OK
        )

    serializer = ReviewSerializer(
        review,
        data=request.data,
        partial=request.method == "PATCH"
    )

    if serializer.is_valid():

        serializer.save()

        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )