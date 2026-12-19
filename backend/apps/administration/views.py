from apps.accounts.models import User
from apps.accounts.permissions import InCategory, CanProvision
from apps.accounts.serializers import StaffRegistration
from apps.accounts.views import Me, Register


class Workspace(Me):
    category = User.Category.ADMIN
    permission_classes = [InCategory]


class Provision(Register):
    permission_classes = [CanProvision]
    category = User.Category.ADMIN
    serializer_class = StaffRegistration
