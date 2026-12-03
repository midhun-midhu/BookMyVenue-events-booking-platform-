from django.urls import path
from .views import wishlist_list_create, wishlist_remove

urlpatterns = [
    path("", wishlist_list_create, name="wishlist-list-create"),
    path(
        "<int:venue_id>/",
        wishlist_remove,
        name="wishlist-remove",
    ),
]