from django.urls import path

from . import views

urlpatterns = [

    path(
        "venue/<int:venue_id>/",
        views.venue_reviews,
        name="venue-reviews"
    ),

    path(
        "create/",
        views.create_review,
        name="create-review"
    ),

    path(
        "<int:pk>/",
        views.review_detail,
        name="review-detail"
    ),

]