from sqlalchemy import Column, String, Text, Boolean, DateTime, func
from ..database.session import Base

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(String(50), primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    message = Column(Text, nullable=False)
    type = Column(String(20), default="info", nullable=False) # info, success, warning, error
    timestamp = Column(DateTime, server_default=func.now(), nullable=False)
    read = Column(Boolean, default=False, nullable=False)
