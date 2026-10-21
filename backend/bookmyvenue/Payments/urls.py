from django.urls import path
from .views import create_payment_intent,admin_all_payments, save_successful_payment

urlpatterns = [
    path("create/",create_payment_intent,name="create_payment_intent"),
    path("admin/all/",admin_all_payments,name="admin_all_payments"),
    path("save-successful/",save_successful_payment,name="save_successful_payment"),
]