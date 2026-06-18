from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class RequestBase(BaseModel):
    customer_name: str
    customer_phone: str
    vehicle_model: str
    vehicle_plate: str
    vehicle_color: str
    issue_type: str
    priority: str
    latitude: float
    longitude: float
    address: str
    notes: Optional[str] = None

class RequestCreate(RequestBase):
    cost: float

class RequestUpdate(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None
    assigned_mechanic_id: Optional[str] = None
    eta_minutes: Optional[int] = None
    payment_status: Optional[str] = None
    cost: Optional[float] = None
    completed_at: Optional[datetime] = None

class RequestDispatch(BaseModel):
    mechanic_id: str

class RequestOut(RequestBase):
    id: str
    status: str
    assigned_mechanic_id: Optional[str] = None
    eta_minutes: Optional[int] = None
    cost: float
    payment_status: str
    created_at: datetime
    completed_at: Optional[datetime] = None

    class Config:
        from_attributes = True
