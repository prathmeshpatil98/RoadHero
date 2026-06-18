from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from ..database.session import Base

class Review(Base):
    __tablename__ = "reviews"

    id = Column(String(50), primary_key=True, index=True)
    customer_name = Column(String(100), nullable=False)
    rating = Column(Integer, default=5, nullable=False)
    sentiment = Column(String(20), default="positive", nullable=False) # positive, neutral, negative
    comment = Column(Text, nullable=True)
    date = Column(DateTime, server_default=func.now(), nullable=False)
    request_id = Column(String(50), ForeignKey("emergency_requests.id", ondelete="SET NULL"), nullable=True)

    # Relationships
    request = relationship("EmergencyRequest", back_populates="reviews")
