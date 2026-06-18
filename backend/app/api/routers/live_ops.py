from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from ...services.dispatch import DispatchService
from ..deps import get_db, get_current_user, RoleChecker
from ...schemas.request import RequestOut, RequestDispatch, RequestUpdate
from ...schemas.mechanic import MechanicOut
from ...models.request import EmergencyRequest
from ...models.mechanic import Mechanic
from ...models.user import User

router = APIRouter(prefix="/live-ops", tags=["live-ops"])

@router.get("/fleet-map", response_model=Dict[str, Any])
def get_fleet_map_markers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    active_requests = db.query(EmergencyRequest).filter(
        EmergencyRequest.status.in_(["pending", "dispatched", "in_progress"])
    ).all()

    online_mechanics = db.query(Mechanic).filter(
        Mechanic.status.in_(["available", "busy"])
    ).all()

    return {
        "active_requests": active_requests,
        "online_mechanics": online_mechanics
    }

@router.post("/dispatch/{request_id}", response_model=RequestOut)
def dispatch_technician(
    request_id: str,
    payload: RequestDispatch,
    db: Session = Depends(get_db),
    current_user: User = Depends(RoleChecker(["super_admin", "operations_manager", "dispatcher"]))
):
    req = DispatchService.assign_mechanic(db, request_id, payload.mechanic_id)
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Emergency call or technician not found"
        )
    return req

@router.post("/update-status/{request_id}", response_model=RequestOut)
def change_ticket_status(
    request_id: str,
    payload: RequestUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not payload.status:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Status value must be provided"
        )
    req = DispatchService.update_request_status(db, request_id, payload.status)
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Request log not found"
        )
    return req

@router.post("/cancel/{request_id}", response_model=RequestOut)
def cancel_ticket(
    request_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(RoleChecker(["super_admin", "operations_manager", "dispatcher"]))
):
    req = DispatchService.update_request_status(db, request_id, "cancelled")
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Request log not found"
        )
    return req
