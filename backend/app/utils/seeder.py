from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import random
from ..models.user import User
from ..models.mechanic import Mechanic
from ..models.customer import Customer
from ..models.request import EmergencyRequest
from ..models.payment import Payment, Invoice
from ..models.review import Review
from ..models.reports import Report
from ..models.notification import Notification
from ..core.security import get_password_hash

def seed_database(db: Session):
    # Check if we already seeded users
    if db.query(User).count() > 0:
        return
        
    print("Seeding database with RoadHero Kolhapur (Maharashtra) operational telemetry...")

    # 1. Create default operators and workforce Users
    admin = User(
        username="admin",
        email="operator@roadhero.co.in",
        hashed_password=get_password_hash("admin123"),
        role="super_admin"
    )
    db.add(admin)

    usernames = ["amit", "rajesh", "vikram", "pooja", "arjun", "sanjay"]
    emails = [f"{n}@roadhero.co.in" for n in usernames]
    user_objects = []
    
    for uname, email in zip(usernames, emails):
        u = User(
            username=uname,
            email=email,
            hashed_password=get_password_hash("password123"),
            role="mechanic"
        )
        db.add(u)
        user_objects.append(u)
        
    db.commit()

    # 2. Seed Mechanics (Kolhapur, Maharashtra locations)
    mechanics_data = [
        {
            "id": "mech-1",
            "name": "Amit Patil",
            "email": "amit.patil@roadhero.co.in",
            "phone": "+91 98230 12049",
            "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "status": "available",
            "rating": 4.9,
            "reviews_count": 124,
            "latitude": 16.6975,
            "longitude": 74.2425,  # Rajarampuri
            "vehicle_type": "Tata Nexon EV flatbed",
            "vehicle_plate": "MH-09-RH-1001",
            "today_revenue": 3200.0,
            "lifetime_rescues": 940,
            "satisfaction_rate": 98,
            "utilization_percent": 78
        },
        {
            "id": "mech-2",
            "name": "Rajesh Chavan",
            "email": "rajesh.chavan@roadhero.co.in",
            "phone": "+91 98199 30498",
            "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "status": "busy",
            "rating": 4.7,
            "reviews_count": 98,
            "latitude": 16.7135,
            "longitude": 74.2580,  # Shahu Market Yard
            "vehicle_type": "Mahindra XUV700 Service Van",
            "vehicle_plate": "MH-09-RH-1002",
            "today_revenue": 5100.0,
            "lifetime_rescues": 712,
            "satisfaction_rate": 95,
            "utilization_percent": 92
        },
        {
            "id": "mech-3",
            "name": "Vikram Shinde",
            "email": "vikram.shinde@roadhero.co.in",
            "phone": "+91 98760 83129",
            "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "status": "available",
            "rating": 4.95,
            "reviews_count": 146,
            "latitude": 16.7090,
            "longitude": 74.2460,  # Tarabai Park
            "vehicle_type": "Toyota Fortuner Heavy Crane",
            "vehicle_plate": "MH-09-RH-1003",
            "today_revenue": 2400.0,
            "lifetime_rescues": 1205,
            "satisfaction_rate": 99,
            "utilization_percent": 65
        },
        {
            "id": "mech-4",
            "name": "Pooja Deshmukh",
            "email": "pooja.deshmukh@roadhero.co.in",
            "phone": "+91 98920 72210",
            "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "status": "offline",
            "rating": 4.8,
            "reviews_count": 84,
            "latitude": 16.6912,
            "longitude": 74.2185,  # Rankala Lake
            "vehicle_type": "Maruti Swift Rescue Car",
            "vehicle_plate": "MH-09-RH-1004",
            "today_revenue": 0.0,
            "lifetime_rescues": 490,
            "satisfaction_rate": 96,
            "utilization_percent": 0
        },
        {
            "id": "mech-5",
            "name": "Arjun Jadhav",
            "email": "arjun.jadhav@roadhero.co.in",
            "phone": "+91 98210 29188",
            "avatar": "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "status": "available",
            "rating": 4.6,
            "reviews_count": 110,
            "latitude": 16.7042,
            "longitude": 74.2515,  # Kawala Naka
            "vehicle_type": "Ola S1 Pro Assist Scooter",
            "vehicle_plate": "MH-09-RH-1005",
            "today_revenue": 1500.0,
            "lifetime_rescues": 832,
            "satisfaction_rate": 92,
            "utilization_percent": 42
        },
        {
            "id": "mech-6",
            "name": "Sanjay Kulkarni",
            "email": "sanjay.kulkarni@roadhero.co.in",
            "phone": "+91 98330 43177",
            "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "status": "busy",
            "rating": 4.92,
            "reviews_count": 158,
            "latitude": 16.7210,
            "longitude": 74.2690,  # Gandhinagar Road
            "vehicle_type": "Hyundai Creta flatbed",
            "vehicle_plate": "MH-09-RH-1006",
            "today_revenue": 4800.0,
            "lifetime_rescues": 1350,
            "satisfaction_rate": 98,
            "utilization_percent": 88
        }
    ]

    for m_idx, m_val in enumerate(mechanics_data):
        user_assoc = db.query(User).filter(User.username == usernames[m_idx]).first()
        mech = Mechanic(
            id=m_val["id"],
            user_id=user_assoc.id if user_assoc else None,
            name=m_val["name"],
            email=m_val["email"],
            phone=m_val["phone"],
            avatar=m_val["avatar"],
            status=m_val["status"],
            rating=m_val["rating"],
            reviews_count=m_val["reviews_count"],
            latitude=m_val["latitude"],
            longitude=m_val["longitude"],
            vehicle_type=m_val["vehicle_type"],
            vehicle_plate=m_val["vehicle_plate"],
            today_revenue=m_val["today_revenue"],
            lifetime_rescues=m_val["lifetime_rescues"],
            satisfaction_rate=m_val["satisfaction_rate"],
            utilization_percent=m_val["utilization_percent"]
        )
        db.add(mech)
    db.commit()

    # 3. Seed Customers
    customers_data = [
        {
            "id": "cust-1",
            "name": "Rahul Kamble",
            "email": "rahul.kamble@gmail.com",
            "phone": "+91 98900 89021",
            "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "lifetime_value": 2400.0,
            "service_count": 2,
            "average_satisfaction": 4.8,
            "status": "active"
        },
        {
            "id": "cust-2",
            "name": "Anjali Joshi",
            "email": "anjali.joshi@yahoo.co.in",
            "phone": "+91 98211 43189",
            "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "lifetime_value": 850.0,
            "service_count": 1,
            "average_satisfaction": 4.0,
            "status": "active"
        },
        {
            "id": "cust-3",
            "name": "Rohan More",
            "email": "rohan.more@outlook.com",
            "phone": "+91 98300 00719",
            "avatar": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "lifetime_value": 12500.0,
            "service_count": 5,
            "average_satisfaction": 5.0,
            "status": "active"
        },
        {
            "id": "cust-4",
            "name": "Priya Yadav",
            "email": "priya.yadav@gmail.com",
            "phone": "+91 98450 91130",
            "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "lifetime_value": 3800.0,
            "service_count": 3,
            "average_satisfaction": 4.9,
            "status": "active"
        },
        {
            "id": "cust-5",
            "name": "Aditya Chavan",
            "email": "aditya.chavan@yahoo.com",
            "phone": "+91 98111 46696",
            "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "lifetime_value": 24500.0,
            "service_count": 8,
            "average_satisfaction": 4.6,
            "status": "active"
        },
        {
            "id": "cust-6",
            "name": "Karan Shinde",
            "email": "karan.shinde@gmail.com",
            "phone": "+91 98700 83393",
            "avatar": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            "lifetime_value": 1800.0,
            "service_count": 1,
            "average_satisfaction": 5.0,
            "status": "active"
        }
    ]

    for c in customers_data:
        cust = Customer(
            id=c["id"],
            name=c["name"],
            email=c["email"],
            phone=c["phone"],
            avatar=c["avatar"],
            lifetime_value=c["lifetime_value"],
            service_count=c["service_count"],
            average_satisfaction=c["average_satisfaction"],
            status=c["status"],
            active_since=datetime.now() - timedelta(days=random.randint(30, 300))
        )
        db.add(cust)
    db.commit()

    # 4. Seed Requests
    requests_data = [
        {
            "id": "req-101",
            "customer_name": "Rahul Kamble",
            "customer_phone": "+91 98900 89021",
            "vehicle_model": "Tata Nexon EV",
            "vehicle_plate": "MH-09-RH-1001",
            "vehicle_color": "Solid Black",
            "issue_type": "Flat Tire",
            "priority": "high",
            "status": "dispatched",
            "latitude": 16.6944,
            "longitude": 74.2238,
            "address": "Mahalaxmi Temple (East Gate Parking, Kolhapur)",
            "assigned_mechanic_id": "mech-2",
            "eta_minutes": 12,
            "cost": 2500.0,
            "payment_status": "pending",
            "notes": "Stuck in traffic. Has no spare tire. Requires flatbed towing assist."
        },
        {
            "id": "req-102",
            "customer_name": "Anjali Joshi",
            "customer_phone": "+91 98211 43189",
            "vehicle_model": "Mahindra XUV700",
            "vehicle_plate": "MH-09-RH-1002",
            "vehicle_color": "Oxford White",
            "issue_type": "Battery Dead",
            "priority": "medium",
            "status": "pending",
            "latitude": 16.7320,
            "longitude": 74.2750,
            "address": "Shiroli Naka (Near Pune-Bangalore Highway)",
            "assigned_mechanic_id": None,
            "eta_minutes": None,
            "cost": 1500.0,
            "payment_status": "pending",
            "notes": "Engine won't crank. Left headlights on overnight. Parked on shoulder. Needs jump start."
        },
        {
            "id": "req-103",
            "customer_name": "Rohan More",
            "customer_phone": "+91 98300 00719",
            "vehicle_model": "Toyota Fortuner",
            "vehicle_plate": "MH-09-RH-1003",
            "vehicle_color": "Matte Black",
            "issue_type": "Engine Failure",
            "priority": "critical",
            "status": "in_progress",
            "latitude": 16.6340,
            "longitude": 74.2880,
            "address": "Gokul Shirgaon MIDC (Opposite Steel Plant)",
            "assigned_mechanic_id": "mech-6",
            "eta_minutes": 4,
            "cost": 5000.0,
            "payment_status": "pending",
            "notes": "Engine smoking, possible cooling line rupture. Blocking factory gates. Critical priority."
        },
        {
            "id": "req-104",
            "customer_name": "Priya Yadav",
            "customer_phone": "+91 98450 91130",
            "vehicle_model": "Maruti Suzuki Swift",
            "vehicle_plate": "MH-09-RH-1004",
            "vehicle_color": "Sarge Green",
            "issue_type": "Lockout",
            "priority": "medium",
            "status": "completed",
            "latitude": 16.6872,
            "longitude": 74.2140,
            "address": "Shalini Palace Road (Rankala Lake Gate)",
            "assigned_mechanic_id": "mech-1",
            "eta_minutes": None,
            "cost": 1800.0,
            "payment_status": "paid",
            "notes": "Keys locked in ignition. Door unlocked successfully."
        },
        {
            "id": "req-105",
            "customer_name": "Aditya Chavan",
            "customer_phone": "+91 98111 46696",
            "vehicle_model": "Ola S1 Pro",
            "vehicle_plate": "MH-09-RH-1005",
            "vehicle_color": "Chrome Red",
            "issue_type": "Fuel/Charge Delivery",
            "priority": "low",
            "status": "completed",
            "latitude": 16.7042,
            "longitude": 74.2515,
            "address": "Kawala Naka Circle (Near Star Hotel)",
            "assigned_mechanic_id": "mech-3",
            "eta_minutes": None,
            "cost": 1200.0,
            "payment_status": "paid",
            "notes": "Battery completely dead. Emergency portable charger delivered."
        },
        {
            "id": "req-106",
            "customer_name": "Karan Shinde",
            "customer_phone": "+91 98700 83393",
            "vehicle_model": "Hyundai Creta",
            "vehicle_plate": "MH-09-RH-1006",
            "vehicle_color": "Rallye Red",
            "issue_type": "Towing",
            "priority": "critical",
            "status": "pending",
            "latitude": 16.6975,
            "longitude": 74.2425,
            "address": "Rajarampuri 2nd Lane (Opposite Janata Bazar)",
            "assigned_mechanic_id": None,
            "eta_minutes": None,
            "cost": 3500.0,
            "payment_status": "pending",
            "notes": "Transmission breakdown, car locked in park gear. Needs crane-lift towing."
        }
    ]

    for r in requests_data:
        req = EmergencyRequest(
            id=r["id"],
            customer_name=r["customer_name"],
            customer_phone=r["customer_phone"],
            vehicle_model=r["vehicle_model"],
            vehicle_plate=r["vehicle_plate"],
            vehicle_color=r["vehicle_color"],
            issue_type=r["issue_type"],
            priority=r["priority"],
            status=r["status"],
            latitude=r["latitude"],
            longitude=r["longitude"],
            address=r["address"],
            assigned_mechanic_id=r["assigned_mechanic_id"],
            eta_minutes=r["eta_minutes"],
            cost=r["cost"],
            payment_status=r["payment_status"],
            notes=r["notes"],
            created_at=datetime.now() - timedelta(minutes=random.randint(15, 200))
        )
        if r["status"] == "completed":
            req.completed_at = datetime.now() - timedelta(minutes=random.randint(5, 50))
        db.add(req)
    db.commit()

    # 5. Seed Payments & Invoices (completed requests)
    for req in db.query(EmergencyRequest).filter(EmergencyRequest.status == "completed").all():
        payment_id = f"txn-{int(datetime.now().timestamp()) + random.randint(1, 999)}"
        invoice_num = f"INV-2026-{random.randint(100, 999)}"
        
        payment = Payment(
            id=payment_id,
            request_id=req.id,
            customer_name=req.customer_name,
            amount=req.cost,
            status="successful",
            payment_method="UPI (PhonePe)",
            invoice_number=invoice_num,
            date=req.completed_at or datetime.now()
        )
        db.add(payment)
        
        invoice = Invoice(
            payment_id=payment_id,
            invoice_number=invoice_num,
            amount=req.cost,
            status="paid",
            issued_at=req.completed_at or datetime.now()
        )
        db.add(invoice)
    db.commit()

    # 6. Seed Reviews
    reviews_data = [
        {
            "id": "rev-1",
            "customer_name": "Priya Yadav",
            "rating": 5,
            "sentiment": "positive",
            "comment": "The mechanic Amit Patil arrived in under 15 minutes! Very professional, unlocked my Swift in seconds.",
            "request_id": "req-104"
        },
        {
            "id": "rev-2",
            "customer_name": "Aditya Chavan",
            "rating": 4,
            "sentiment": "positive",
            "comment": "Quick response and battery charge assist at Kawala Naka. Smooth service.",
            "request_id": "req-105"
        }
    ]

    for rev in reviews_data:
        db_rev = Review(
            id=rev["id"],
            customer_name=rev["customer_name"],
            rating=rev["rating"],
            sentiment=rev["sentiment"],
            comment=rev["comment"],
            request_id=rev["request_id"]
        )
        db.add(db_rev)
    db.commit()

    # 7. Seed Reports
    reports_data = [
        {
            "id": "rep-1",
            "name": "q2_operational_efficiency_report",
            "type": "operations",
            "format": "pdf",
            "file_size": "4.2 MB",
            "scheduled_interval": "monthly"
        },
        {
            "id": "rep-2",
            "name": "revenue_daily_settlement_june_16",
            "type": "revenue",
            "format": "xlsx",
            "file_size": "780 KB",
            "scheduled_interval": "daily"
        }
    ]

    for rep in reports_data:
        db_rep = Report(
            id=rep["id"],
            name=rep["name"],
            type=rep["type"],
            format=rep["format"],
            file_size=rep["file_size"],
            scheduled_interval=rep["scheduled_interval"],
            generated_at=datetime.now() - timedelta(days=2)
        )
        db.add(db_rep)
    db.commit()

    # 8. Seed Notifications
    notifs_data = [
        {
            "id": "not-1",
            "title": "New Emergency Call",
            "message": "Karan Shinde reported Towing needed at Rajarampuri.",
            "type": "error"
        },
        {
            "id": "not-2",
            "title": "Dispatch Accepted",
            "message": "Rajesh Chavan is en route to Rahul Kamble (Tata Nexon EV) with ETA 12 mins.",
            "type": "success"
        }
    ]

    for n in notifs_data:
        db_notif = Notification(
            id=n["id"],
            title=n["title"],
            message=n["message"],
            type=n["type"],
            read=False,
            timestamp=datetime.now() - timedelta(minutes=15)
        )
        db.add(db_notif)
    db.commit()

    print("RoadHero initial operational telemetry seeded successfully!")
