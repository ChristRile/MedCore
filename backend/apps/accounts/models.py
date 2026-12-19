from django.contrib.auth.models import AbstractUser, UserManager
from django.db import models


class AccountsManager(UserManager):
    def create_superuser(self, username, email=None, password=None, **extra):
        extra["category"] = User.Category.ADMIN
        return super().create_superuser(username, email, password, **extra)


class User(AbstractUser):
    class Category(models.TextChoices):
        ADMIN = "administrator", "Administrator"
        EMPLOYEE = "employee", "Employee"
        PATIENT = "patient", "Patient"

    email = models.EmailField(unique=True)
    category = models.CharField(max_length=16, choices=Category, default=Category.PATIENT)
    objects = AccountsManager()

    class Meta(AbstractUser.Meta):
        constraints = [
            models.UniqueConstraint(models.functions.Lower("email"), name="unique_email_ci"),
        ]
