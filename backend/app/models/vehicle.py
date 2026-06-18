from sqlalchemy import Column, Integer, String, ForeignKey
from ..database.session import Base

class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    model = Column(String(100), nullable=False)
    plate = Column(String(20), unique=True, index=True, nullable=False)
    color = Column(String(30), nullable=False)
    owner_id = Column(String(50), nullable=True) # References Customer.id or Mechanic.id
    owner_type = Column(String(20), nullable=True) # customer, mechanic
