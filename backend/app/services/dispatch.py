from datetime import datetime
import random
from sqlalchemy.orm import Session
from ..models.request import EmergencyRequest
from ..models.mechanic import Mechanic
from ..models.payment import Payment, Invoice
from ..models.notification import Notification

class DispatchService:
    @staticmethod
    def assign_mechanic(db: Session, request_id: str, mechanic_id: str) -> EmergencyRequest | None:
        req = db.query(EmergencyRequest).filter(EmergencyRequest.id == request_id).first()
        mech = db.query(Mechanic).filter(Mechanic.id == mechanic_id).first()
        
        if not req or not mech:
            return None
            
        req.status = "dispatched"
        req.assigned_mechanic_id = mechanic_id
        req.eta_minutes = random.randint(5, 20)
        
        mech.status = "busy"
        
        # Add alert notification
        notif = Notification(
            id=f"not-{int(datetime.now().timestamp() * 1000)}",
            title="Mechanic Dispatched",
            message=f"{mech.name} dispatched to {req.customer_name} ({req.issue_type}).",
            type="success",
            read=False
        )
        db.add(notif)
        db.commit()
        db.refresh(req)
        return req

    @staticmethod
    def update_request_status(db: Session, request_id: str, status: str) -> EmergencyRequest | None:
        req = db.query(EmergencyRequest).filter(EmergencyRequest.id == request_id).first()
        if not req:
            return None
            
        req.status = status
        
        # If completing, free up mechanic and bill the customer
        if status == "completed":
            req.completed_at = datetime.now()
            req.payment_status = "paid"
            req.eta_minutes = None
            
            if req.assigned_mechanic_id:
                mech = db.query(Mechanic).filter(Mechanic.id == req.assigned_mechanic_id).first()
                if mech:
                    mech.status = "available"
                    mech.today_revenue += req.cost
                    mech.lifetime_rescues += 1
            
            # Create successful payment
            payment_id = f"txn-{int(datetime.now().timestamp())}"
            invoice_num = f"INV-2026-{random.randint(100, 999)}"
            
            payment = Payment(
                id=payment_id,
                request_id=req.id,
                customer_name=req.customer_name,
                amount=req.cost,
                status="successful",
                payment_method="Credit Card (Stripe)",
                invoice_number=invoice_num
            )
            db.add(payment)
            
            invoice = Invoice(
                payment_id=payment_id,
                invoice_number=invoice_num,
                amount=req.cost,
                status="paid"
            )
            db.add(invoice)

        elif status == "cancelled":
            req.eta_minutes = None
            if req.assigned_mechanic_id:
                mech = db.query(Mechanic).filter(Mechanic.id == req.assigned_mechanic_id).first()
                if mech:
                    mech.status = "available"
            req.assigned_mechanic_id = None
            
        # Add alert notification
        status_titles = {
            "in_progress": "Rescue In Progress",
            "completed": "Rescue Completed",
            "cancelled": "Rescue Cancelled",
        }
        notif = Notification(
            id=f"not-{int(datetime.now().timestamp() * 1000)}",
            title=status_titles.get(status, "Request Updated"),
            message=f"Operation for {req.customer_name} status updated to {status}.",
            type="success" if status == "completed" else "info",
            read=False
        )
        db.add(notif)
        db.commit()
        db.refresh(req)
        return req
