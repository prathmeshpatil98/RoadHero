from sqlalchemy import Column, String, Float, Integer, DateTime, func
from sqlalchemy.orm import relationship
from ..database.session import Base

class Customer(Base):
    __tablename__ = "customers"

    id = Column(String(50), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    phone = Column(String(30), nullable=False)
    avatar = Column(String(255), nullable=True)
    lifetime_value = Column(Float, default=0.0)
    service_count = Column(Integer, default=0)
    average_satisfaction = Column(Float, default=5.0)
    active_since = Column(DateTime, server_default=func.now(), nullable=False)
    status = Column(String(20), default="active", nullable=False) # active, churn_risk, inactive

    # Relationships
    # None explicit, can join on customerName if needed or linked via request FKs
