from django.contrib.auth import authenticate, login, logout, update_session_auth_hash
from django.contrib.auth.forms import PasswordChangeForm, PasswordResetForm
from django.db import IntegrityError, transaction
from django.middleware.csrf import get_token
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect
from rest_framework.permissions import AllowAny
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import User
from .serializers import Account, Registration


@method_decorator(csrf_protect, name="dispatch")
class Public(APIView):
    permission_classes = [AllowAny]
    throttle_scope = "auth"

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        if request.method == "POST" and not isinstance(request.data, dict):
            raise ValidationError("Expected an object.")


class Csrf(Public):
    throttle_scope = None

    def get(self, request):
        return Response({"token": get_token(request)})


class Login(Public):
    patient = False

    def post(self, request):
        name, password = request.data.get("username"), request.data.get("password")
        if not isinstance(name, str) or not isinstance(password, str) or len(name) > 150:
            return Response({"detail": "Enter your username and password."}, status=400)
        user = authenticate(request, username=name, password=password)
        if not user or (user.category == User.Category.PATIENT) != self.patient:
            return Response({"detail": "Check your credentials and selected portal."}, status=400)
        login(request, user)
        return Response(Account(user).data)


class Register(Public):
    serializer_class = Registration

    def post(self, request):
        form = self.serializer_class(data=request.data)
        form.is_valid(raise_exception=True)
        try:
            with transaction.atomic():
                user = form.save()
        except IntegrityError:
            return Response({"detail": "Username or email is unavailable."}, status=400)
        return Response(Account(user).data, status=201)


class Me(APIView):
    def get(self, request):
        return Response(Account(request.user).data)


class Logout(APIView):
    def post(self, request):
        logout(request)
        return Response(status=204)


class PasswordChange(APIView):
    def post(self, request):
        if not isinstance(request.data, dict):
            raise ValidationError("Expected an object.")
        form = PasswordChangeForm(request.user, request.data)
        if not form.is_valid():
            return Response(form.errors, status=400)
        update_session_auth_hash(request, form.save())
        return Response(status=204)


class Reset(Public):
    def post(self, request):
        form = PasswordResetForm(request.data)
        if not form.is_valid():
            return Response(form.errors, status=400)
        form.save(request=request, use_https=request.is_secure())
        return Response(status=204)
