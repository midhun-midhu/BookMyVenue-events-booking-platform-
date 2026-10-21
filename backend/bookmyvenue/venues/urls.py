from django.urls import path
from .views import (venue_list, venue_detail,get_locations,owner_venues,
                    add_venue,amenity_list,edit_venue,delete_venue,
                    admin_pending_venues,approve_venue,reject_venue,admin_all_venues,admin_venue_detail)

urlpatterns = [

    # customer APIs
    path('', venue_list),
    path('<int:pk>/', venue_detail),
    path('locations/', get_locations),

    # Owner APIs
    path("owner/my-venues/", owner_venues),
    path("add/", add_venue),
    path("amenities/", amenity_list),

    path("edit/<int:pk>/", edit_venue),
    path("delete/<int:pk>/", delete_venue),


    # Admin APIs
    path("admin/pending-venues/", admin_pending_venues),
    path("admin/approve-venue/<int:pk>/", approve_venue),
    path("admin/reject-venue/<int:pk>/", reject_venue),
    path("admin/all-venues/",admin_all_venues,),
    path("admin/venues/<int:pk>/", admin_venue_detail),
]