from django.contrib import admin
from django.contrib.auth import views as auth
from django.urls import path

from apps.accounts import views
from apps.administration import views as administration
from apps.employees import views as employees
from apps.patients import views as patients

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/csrf/", views.Csrf.as_view()),
    path("api/auth/login/", views.Login.as_view()),
    path("api/auth/patient-login/", views.Login.as_view(patient=True)),
    path("api/auth/register/", views.Register.as_view()),
    path("api/auth/logout/", views.Logout.as_view()),
    path("api/auth/me/", views.Me.as_view()),
    path("api/auth/password/", views.PasswordChange.as_view()),
    path("api/auth/reset/", views.Reset.as_view()),
    path("api/reset/<uidb64>/<token>/", auth.PasswordResetConfirmView.as_view(), name="password_reset_confirm"),
    path("api/reset/done/", auth.PasswordResetCompleteView.as_view(), name="password_reset_complete"),
    path("api/administration/accounts/", administration.Provision.as_view()),
    path("api/administration/", administration.Workspace.as_view()),
    path("api/employees/", employees.Workspace.as_view()),
    path("api/patients/", patients.Workspace.as_view()),
]
