from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class ReviewBase(BaseModel):
    customer_name: str
    rating: int = Field(..., ge=1, le=5)
    sentiment: str
    comment: Optional[str] = None
    request_id: Optional[str] = None

class ReviewCreate(ReviewBase):
    pass

class ReviewOut(ReviewBase):
    id: str
    date: datetime

    class Config:
        from_attributes = True

class ReviewAnalytics(BaseModel):
    average_rating: float
    total_reviews: int
    positive_percentage: float
    negative_count: int
