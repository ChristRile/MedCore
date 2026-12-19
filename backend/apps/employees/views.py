from apps.accounts.models import User
from apps.accounts.permissions import InCategory
from apps.accounts.views import Me


class Workspace(Me):
    category = User.Category.EMPLOYEE
    permission_classes = [InCategory]

