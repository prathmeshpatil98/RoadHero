from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ReportBase(BaseModel):
    name: str
    type: str # revenue, operations, mechanics, customers, reviews
    format: str # pdf, xlsx, csv
    scheduled_interval: Optional[str] = None # daily, weekly, monthly, null

class ReportCreate(ReportBase):
    pass

class ReportOut(ReportBase):
    id: str
    generated_at: datetime
    file_size: str

    class Config:
        from_attributes = True
