from django.urls import path
from .views import register_user, user_profile,edit_profile,change_password

urlpatterns = [

    path('register/', register_user),
    path("profile/",user_profile,name="profile",),
    path("edit-profile/",edit_profile,name="edit_profile",),
    path("change-password/",change_password,name="change_password",),
]