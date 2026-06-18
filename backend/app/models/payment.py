from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from ..database.session import Base

class Payment(Base):
    __tablename__ = "payments"

    id = Column(String(50), primary_key=True, index=True)
    request_id = Column(String(50), ForeignKey("emergency_requests.id", ondelete="SET NULL"), nullable=True)
    customer_name = Column(String(100), nullable=False)
    amount = Column(Float, nullable=False)
    status = Column(String(20), default="pending", nullable=False) # successful, pending, failed
    date = Column(DateTime, server_default=func.now(), nullable=False)
    payment_method = Column(String(50), nullable=False) # Apple Pay, Credit Card (Stripe), PayPal, etc.
    invoice_number = Column(String(50), unique=True, index=True, nullable=False)

    # Relationships
    request = relationship("EmergencyRequest", back_populates="payments")
    invoice = relationship("Invoice", back_populates="payment", uselist=False)

class Invoice(Base):
    __tablename__ = "invoices"

    id = Column(Integer, primary_key=True, index=True)
    payment_id = Column(String(50), ForeignKey("payments.id", ondelete="CASCADE"), nullable=False)
    invoice_number = Column(String(50), unique=True, index=True, nullable=False)
    amount = Column(Float, nullable=False)
    issued_at = Column(DateTime, server_default=func.now(), nullable=False)
    due_at = Column(DateTime, nullable=True)
    status = Column(String(20), default="unpaid", nullable=False) # paid, unpaid, overdue

    # Relationships
    payment = relationship("Payment", back_populates="invoice")
