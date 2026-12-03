from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from venues.models import Venue
from .models import WishlistItem
from .serializers import WishlistItemSerializer


@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def wishlist_list_create(request):
    if request.method == "GET":
        items = WishlistItem.objects.filter(
            user=request.user
        ).select_related("venue")

        serializer = WishlistItemSerializer(
            items, many=True, context={"request": request}
        )
        return Response(serializer.data)

    venue_id = request.data.get("venue")

    if not venue_id:
        return Response(
            {"error": "Venue ID is required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    venue = get_object_or_404(
        Venue, id=venue_id, status="APPROVED"
    )

    item, created = WishlistItem.objects.get_or_create(
        user=request.user,
        venue=venue,
    )

    serializer = WishlistItemSerializer(
        item, context={"request": request}
    )

    return Response(
        serializer.data,
        status=status.HTTP_201_CREATED if created
        else status.HTTP_200_OK,
    )


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def wishlist_remove(request, venue_id):
    item = get_object_or_404(
        WishlistItem,
        user=request.user,
        venue_id=venue_id,
    )
    item.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)