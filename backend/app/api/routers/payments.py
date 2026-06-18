from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from ..deps import get_db, get_current_user
from ...models.payment import Payment
from ...models.user import User
from ...schemas.payment import PaymentOut

router = APIRouter(prefix="/payments", tags=["payments"])

@router.get("", response_model=List[PaymentOut])
def get_transactions_ledger(
    status: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Payment)
    
    if status and status != "all":
        query = query.filter(Payment.status == status)
        
    if search:
        query = query.filter(
            (Payment.customer_name.ilike(f"%{search}%")) |
            (Payment.invoice_number.ilike(f"%{search}%")) |
            (Payment.id.ilike(f"%{search}%"))
        )
        
    return query.order_by(Payment.date.desc()).all()
