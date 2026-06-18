from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
import random

from ..deps import get_db, get_current_user
from ...models.reports import Report as DbReport
# Since reports model was not separately defined, we can declare its mapping here
# or import it if defined under models. Let's make sure it maps to a Report SQLAlchemy class
from ...models.user import User
from ...schemas.reports import ReportOut, ReportCreate

router = APIRouter(prefix="/reports", tags=["reports"])

# Let's write the routing using DbReport. In SQLAlchemy we will add this under a new file
# backend/app/models/reports.py to match. I will create that shortly!
@router.get("", response_model=List[ReportOut])
def get_reports_archive(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(DbReport).order_by(DbReport.generated_at.desc()).all()

@router.post("", response_model=ReportOut, status_code=status.HTTP_201_CREATED)
def create_and_schedule_report(
    payload: ReportCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    rep_id = f"rep-{int(datetime.now().timestamp())}"
    file_size_mb = round(random.random() * 5 + 0.2, 1)
    
    db_report = DbReport(
        id=rep_id,
        name=payload.name.lower().replace(" ", "_"),
        type=payload.type,
        format=payload.format,
        file_size=f"{file_size_mb} MB",
        scheduled_interval=payload.scheduled_interval,
        generated_at=datetime.now()
    )
    db.add(db_report)
    db.commit()
    db.refresh(db_report)
    return db_report

@router.delete("/{report_id}")
def delete_scheduled_report(
    report_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    rep = db.query(DbReport).filter(DbReport.id == report_id).first()
    if not rep:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report log not found"
        )
    db.delete(rep)
    db.commit()
    return {"detail": "Report deleted successfully"}
