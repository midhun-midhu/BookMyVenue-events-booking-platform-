from django.urls import path
from .views import (
    become_owner,
    owner_profile,
    owner_dashboard,
    admin_profile,
    admin_users,
    admin_dashboard,
    admin_analytics,
)

urlpatterns = [
    # Owner APIs
    path("become-owner/", become_owner, name="become-owner"),
    path("profile/", owner_profile, name="owner-profile"),
    path("dashboard/", owner_dashboard, name="owner-dashboard"),

    # Admin APIs
    path("admin/profile/", admin_profile, name="admin-profile"),
    path("admin/users/", admin_users, name="admin-users"),
    path("admin/dashboard/", admin_dashboard, name="admin_dashboard"),
    path("admin/analytics/", admin_analytics, name="admin_analytics"),
]