from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import User


class Account(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "email", "category")
        read_only_fields = ("category",)


class Registration(Account):
    password = serializers.CharField(write_only=True, trim_whitespace=False, max_length=256)

    class Meta(Account.Meta):
        fields = Account.Meta.fields + ("password",)

    def validate_email(self, value):
        return value.lower()

    def validate(self, attrs):
        validate_password(attrs["password"], User(**attrs))
        return attrs

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class StaffRegistration(Registration):
    category = serializers.ChoiceField(choices=[User.Category.ADMIN, User.Category.EMPLOYEE])
