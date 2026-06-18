from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from ..deps import get_db, get_current_user, RoleChecker
from ...schemas.request import RequestOut, RequestCreate, RequestUpdate
from ...models.request import EmergencyRequest
from ...models.user import User

router = APIRouter(prefix="/requests", tags=["requests"])

@router.get("", response_model=List[RequestOut])
def get_requests(
    status: Optional[str] = None,
    priority: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(EmergencyRequest)
    
    if status and status != "all":
        query = query.filter(EmergencyRequest.status == status)
    if priority and priority != "all":
        query = query.filter(EmergencyRequest.priority == priority)
    if search:
        query = query.filter(
            (EmergencyRequest.customer_name.ilike(f"%{search}%")) |
            (EmergencyRequest.vehicle_plate.ilike(f"%{search}%")) |
            (EmergencyRequest.address.ilike(f"%{search}%")) |
            (EmergencyRequest.id.ilike(f"%{search}%"))
        )
        
    return query.order_by(EmergencyRequest.created_at.desc()).all()

@router.get("/{request_id}", response_model=RequestOut)
def get_request_by_id(
    request_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    req = db.query(EmergencyRequest).filter(EmergencyRequest.id == request_id).first()
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Request ticket not found"
        )
    return req

@router.post("", response_model=RequestOut, status_code=status.HTTP_201_CREATED)
def create_request(
    payload: RequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    req_id = f"req-{int(datetime.now().timestamp() % 100000)}"
    db_req = EmergencyRequest(
        id=req_id,
        customer_name=payload.customer_name,
        customer_phone=payload.customer_phone,
        vehicle_model=payload.vehicle_model,
        vehicle_plate=payload.vehicle_plate,
        vehicle_color=payload.vehicle_color,
        issue_type=payload.issue_type,
        priority=payload.priority,
        latitude=payload.latitude,
        longitude=payload.longitude,
        address=payload.address,
        notes=payload.notes,
        cost=payload.cost,
        status="pending"
    )
    db.add(db_req)
    db.commit()
    db.refresh(db_req)
    return db_req
