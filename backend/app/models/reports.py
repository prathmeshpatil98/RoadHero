from sqlalchemy import Column, String, DateTime, func
from ..database.session import Base

class Report(Base):
    __tablename__ = "reports"

    id = Column(String(50), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    type = Column(String(50), nullable=False) # revenue, operations, mechanics, customers, reviews
    format = Column(String(20), nullable=False) # pdf, xlsx, csv
    generated_at = Column(DateTime, server_default=func.now(), nullable=False)
    file_size = Column(String(20), nullable=False)
    scheduled_interval = Column(String(30), nullable=True) # daily, weekly, monthly, null
