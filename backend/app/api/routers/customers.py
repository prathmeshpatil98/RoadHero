from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from ..deps import get_db, get_current_user
from ...models.customer import Customer
from ...models.user import User
from ...schemas.settings import MemberOut

router = APIRouter(prefix="/customers", tags=["customers"])

# We define a custom return shape that maps cleanly to Customer model fields
@router.get("")
def get_customers(
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Customer)
    if search:
        query = query.filter(
            (Customer.name.ilike(f"%{search}%")) |
            (Customer.email.ilike(f"%{search}%")) |
            (Customer.phone.ilike(f"%{search}%"))
        )
    return query.order_by(Customer.lifetime_value.desc()).all()

@router.get("/{customer_id}")
def get_customer_by_id(
    customer_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    cust = db.query(Customer).filter(Customer.id == customer_id).first()
    if not cust:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Customer file not found"
        )
    return cust
