from django.contrib.auth.models import Group, Permission
from django.core import mail
from django.test import TestCase, override_settings
from rest_framework.test import APIClient

from .models import User


@override_settings(PASSWORD_HASHERS=["django.contrib.auth.hashers.MD5PasswordHasher"])
class AccessTests(TestCase):
    def setUp(self):
        self.client = APIClient(enforce_csrf_checks=True)
        self.token()

    def token(self):
        token = self.client.get("/api/auth/csrf/").json()["token"]
        self.client.credentials(HTTP_X_CSRFTOKEN=token)

    def credentials(self, name):
        return dict(username=name, email=name+"@example.org", password="Test-only-35!k")

    def test_public_registration(self):
        data = self.credentials("test")
        data.update(category="administrator", is_staff=True, is_superuser=True, groups=[1])
        result = self.client.post("/api/auth/register/", data, format="json")
        self.assertEqual(result.status_code, 201)
        user = User.objects.get()
        self.assertEqual(user.category, "patient")
        self.assertFalse(user.is_staff or user.is_superuser or user.groups.exists())
        self.assertTrue(user.check_password(data["password"]))
        self.assertNotIn("password", result.json())

    def test_csrf(self):
        self.client.credentials()
        for endpoint in ("login", "patient-login", "register", "reset"):
            self.assertEqual(self.client.post(f"/api/auth/{endpoint}/").status_code, 403)

    def test_portals(self):
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 403)
        for category, path in zip(User.Category.values, ("administration", "employees", "patients")):
            data = self.credentials(category)
            User.objects.create_user(**data, category=category)
            for endpoint in ("login", "patient-login"):
                correct = (category == "patient") == (endpoint == "patient-login")
                response = self.client.post(f"/api/auth/{endpoint}/", data)
                self.assertEqual(response.status_code, 200 if correct else 400)
                self.token()
            self.assertEqual(self.client.get("/api/auth/me/").json()["category"], category)
            for area in ("administration", "employees", "patients"):
                self.assertEqual(self.client.get(f"/api/{area}/").status_code, 200 if area == path else 403)
            self.client.credentials()
            self.assertEqual(self.client.post("/api/auth/logout/").status_code, 403)
            self.token()
            self.assertEqual(self.client.post("/api/auth/logout/").status_code, 204)
            self.assertEqual(self.client.get("/api/auth/me/").status_code, 403)

    def test_provision(self):
        url = "/api/administration/accounts/"
        data = dict(**self.credentials("new"), category="employee")
        group = Group.objects.create(name="Provisioners")
        group.permissions.add(Permission.objects.get(codename="add_user"))
        for category in User.Category.values:
            user = User.objects.create_user(**self.credentials(category), category=category)
            self.client.force_login(user)
            self.token()
            self.assertEqual(self.client.post(url, data).status_code, 403)
            user.groups.add(group)
            self.assertEqual(self.client.post(url, data).status_code, 201 if category == "administrator" else 403)
        self.assertEqual(User.objects.get(username="new").category, "employee")

    def test_passwords(self):
        data = self.credentials("root")
        user = User.objects.create_superuser(**data)
        self.assertEqual(user.category, "administrator")
        self.client.force_login(user)
        self.token()
        new = "a-new-test-Pass!7"
        response = self.client.post("/api/auth/password/", dict(
            old_password=data["password"], new_password1=new, new_password2=new))
        self.assertEqual(response.status_code, 204)
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 200)
        self.assertEqual(self.client.post("/api/auth/reset/", data).status_code, 204)
        self.assertIn("/api/reset/", mail.outbox[0].body)
        link = next(line for line in mail.outbox[0].body.splitlines() if "/api/reset/" in line)
        response = self.client.get(link, follow=True)
        self.assertContains(response, "new_password1")

    def test_staff_admin_form(self):
        admin = User.objects.create_superuser(**self.credentials("admin"))
        self.client.force_login(admin)
        response = self.client.get("/admin/accounts/user/add/")
        self.assertContains(response, 'name="category"')
        self.assertContains(response, 'name="email"')
