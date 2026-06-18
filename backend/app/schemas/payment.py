from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class PaymentBase(BaseModel):
    request_id: Optional[str] = None
    customer_name: str
    amount: float
    status: str
    payment_method: str
    invoice_number: str

class PaymentCreate(PaymentBase):
    pass

class PaymentOut(PaymentBase):
    id: str
    date: datetime

    class Config:
        from_attributes = True

class InvoiceOut(BaseModel):
    id: int
    payment_id: str
    invoice_number: str
    amount: float
    issued_at: datetime
    due_at: Optional[datetime] = None
    status: str

    class Config:
        from_attributes = True
