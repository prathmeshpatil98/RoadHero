from sqlalchemy import Column, String, Float, Integer, DateTime, Text, ForeignKey, func
from sqlalchemy.orm import relationship
from ..database.session import Base

class EmergencyRequest(Base):
    __tablename__ = "emergency_requests"

    id = Column(String(50), primary_key=True, index=True)
    customer_name = Column(String(100), nullable=False)
    customer_phone = Column(String(30), nullable=False)
    vehicle_model = Column(String(100), nullable=False)
    vehicle_plate = Column(String(20), nullable=False)
    vehicle_color = Column(String(30), nullable=False)
    issue_type = Column(String(50), nullable=False) # Flat Tire, Engine Failure, Battery Dead, Fuel Delivery, Lockout, Towing, Accident
    priority = Column(String(20), default="medium", nullable=False) # critical, high, medium, low
    status = Column(String(20), default="pending", nullable=False) # pending, dispatched, in_progress, completed, cancelled
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    address = Column(String(255), nullable=False)
    assigned_mechanic_id = Column(String(50), ForeignKey("mechanics.id", ondelete="SET NULL"), nullable=True)
    eta_minutes = Column(Integer, nullable=True)
    cost = Column(Float, default=0.0)
    payment_status = Column(String(20), default="pending", nullable=False) # paid, pending, failed
    created_at = Column(DateTime, server_default=func.now(), nullable=False)
    completed_at = Column(DateTime, nullable=True)
    notes = Column(Text, nullable=True)

    # Relationships
    assigned_mechanic = relationship("Mechanic", back_populates="requests")
    payments = relationship("Payment", back_populates="request")
    reviews = relationship("Review", back_populates="request")
