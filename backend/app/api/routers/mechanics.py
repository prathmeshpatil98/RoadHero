from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from ..deps import get_db, get_current_user
from ...schemas.mechanic import MechanicOut, MechanicUpdate
from ...models.mechanic import Mechanic
from ...models.user import User

router = APIRouter(prefix="/mechanics", tags=["mechanics"])

@router.get("", response_model=List[MechanicOut])
def get_mechanics_list(
    status: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Mechanic)
    
    if status and status != "all":
        query = query.filter(Mechanic.status == status)
        
    if search:
        query = query.filter(
            (Mechanic.name.ilike(f"%{search}%")) |
            (Mechanic.vehicle_plate.ilike(f"%{search}%")) |
            (Mechanic.vehicle_type.ilike(f"%{search}%"))
        )
        
    return query.all()

@router.get("/{mechanic_id}", response_model=MechanicOut)
def get_mechanic_by_id(
    mechanic_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    mech = db.query(Mechanic).filter(Mechanic.id == mechanic_id).first()
    if not mech:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Technician profile not found"
        )
    return mech
