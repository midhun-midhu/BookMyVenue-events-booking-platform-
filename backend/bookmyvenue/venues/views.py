from rest_framework.decorators import api_view,permission_classes
from rest_framework.response import Response
from django.db.models import Q
from rest_framework import status

from .models import Venue, Amenity
from .serializers import VenueSerializer, AmenitySerializer

from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django.shortcuts import get_object_or_404





@api_view(["GET"])
def amenity_list(request):
    amenities = Amenity.objects.all()
    serializer = AmenitySerializer(amenities, many=True)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_venue(request):

    serializer = VenueSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(owner=request.user)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(["GET"])
def venue_list(request):

    search = request.GET.get("search", "")
    location = request.GET.get("location", "")

    # Only approved venues are visible to users
    venues = Venue.objects.filter(
        status="APPROVED"
    )

    # Search by venue name or location
    if search:
        venues = venues.filter(
            Q(name__icontains=search) |
            Q(location__icontains=search)
        )

    # Filter by selected location
    if location:
        venues = venues.filter(
            location__iexact=location
        )

    serializer = VenueSerializer(
        venues,
        many=True
    )

    return Response(serializer.data)


@api_view(["GET"])
def venue_detail(request, pk):

    venue = get_object_or_404(Venue,id=pk,status="APPROVED")

    serializer = VenueSerializer(venue)

    return Response(serializer.data)


@api_view(["GET"])
def get_locations(request):

    locations = Venue.objects.values_list(
        "location",
        flat=True
    ).distinct()

    return Response(locations)




@api_view(["GET"])
@permission_classes([IsAuthenticated])
def owner_venues(request):

    print("Logged in user:", request.user)

    venues = Venue.objects.filter(owner=request.user)

    serializer = VenueSerializer(
        venues,
        many=True
    )

    return Response(serializer.data)



@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def edit_venue(request, pk):

    try:
        venue = Venue.objects.get(id=pk, owner=request.user)
    except Venue.DoesNotExist:
        return Response(
            {"message": "Venue not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = VenueSerializer(
        venue,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():
        serializer.save()

        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_venue(request, pk):

    try:
        venue = Venue.objects.get(id=pk, owner=request.user)
    except Venue.DoesNotExist:
        return Response(
            {"message": "Venue not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    venue.delete()

    return Response(
        {"message": "Venue deleted successfully"},
        status=status.HTTP_200_OK
    )



# admin side APIs

@api_view(["GET"])
@permission_classes([IsAdminUser])
def admin_pending_venues(request):

    venues = Venue.objects.filter(
        status="PENDING"
    ).order_by("-created_at")

    serializer = VenueSerializer(
        venues,
        many=True
    )

    return Response(serializer.data)


@api_view(["PATCH"])
@permission_classes([IsAdminUser])
def approve_venue(request, pk):

    venue = get_object_or_404(
        Venue,
        id=pk,
        status="PENDING"
    )

    venue.status = "APPROVED"
    venue.save()

    return Response(VenueSerializer(venue).data)



@api_view(["PATCH"])
@permission_classes([IsAdminUser])
def reject_venue(request, pk):

    venue = get_object_or_404(
        Venue,
        id=pk,
        status="PENDING"
    )

    venue.status = "REJECTED"
    venue.save()

    return Response(VenueSerializer(venue).data)    




@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_all_venues(request):

    venues = Venue.objects.all().order_by("-created_at")

    serializer = VenueSerializer(
        venues,
        many=True
    )

    return Response(serializer.data)



@api_view(["GET"])
@permission_classes([IsAuthenticated, IsAdminUser])
def admin_venue_detail(request, pk):

    venue = get_object_or_404(
        Venue,
        id=pk
    )

    serializer = VenueSerializer(venue)

    return Response(serializer.data)