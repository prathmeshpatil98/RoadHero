from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from ..database.session import Base

class Mechanic(Base):
    __tablename__ = "mechanics"

    id = Column(String(50), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    phone = Column(String(30), nullable=False)
    avatar = Column(String(255), nullable=True)
    status = Column(String(20), default="available", nullable=False) # available, busy, offline
    rating = Column(Float, default=5.0)
    reviews_count = Column(Integer, default=0)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    vehicle_type = Column(String(100), nullable=False)
    vehicle_plate = Column(String(20), unique=True, index=True, nullable=False)
    today_revenue = Column(Float, default=0.0)
    lifetime_rescues = Column(Integer, default=0)
    satisfaction_rate = Column(Integer, default=100)
    utilization_percent = Column(Integer, default=0)

    # Relationships
    user = relationship("User", back_populates="mechanic_profile")
    requests = relationship("EmergencyRequest", back_populates="assigned_mechanic")
