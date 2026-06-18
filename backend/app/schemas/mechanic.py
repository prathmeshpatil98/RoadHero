from pydantic import BaseModel, EmailStr
from typing import Optional

class MechanicBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    avatar: Optional[str] = None
    status: str
    latitude: float
    longitude: float
    vehicle_type: str
    vehicle_plate: str

class MechanicCreate(MechanicBase):
    pass

class MechanicUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    status: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    today_revenue: Optional[float] = None
    lifetime_rescues: Optional[int] = None
    satisfaction_rate: Optional[int] = None
    utilization_percent: Optional[int] = None

class MechanicOut(MechanicBase):
    id: str
    today_revenue: float
    lifetime_rescues: int
    satisfaction_rate: int
    utilization_percent: int

    class Config:
        from_attributes = True
