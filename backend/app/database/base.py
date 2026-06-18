# Import all the models so that Base has them before being
# imported by Alembic or used for metadata checks
from .session import Base
from ..models.user import User
from ..models.mechanic import Mechanic
from ..models.customer import Customer
from ..models.vehicle import Vehicle
from ..models.request import EmergencyRequest
from ..models.payment import Payment, Invoice
from ..models.review import Review
from ..models.notification import Notification
from ..models.activity import ActivityLog
from ..models.reports import Report
