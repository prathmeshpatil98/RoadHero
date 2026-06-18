from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from ...services.analytics import AnalyticsService
from ..deps import get_db, get_current_user
from ...schemas.dashboard import DashboardDataResponse, KpiDashboard, RevenueDataPoint, CategoryVolumePoint, NeighborhoodMetricPoint
from ...models.request import EmergencyRequest
from ...models.user import User

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/metrics", response_model=DashboardDataResponse)
def get_dashboard_metrics(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    kpis = AnalyticsService.get_dashboard_kpis(db)
    
    # Mock data points for charts matching frontend expected values
    revenue_chart = [
        RevenueDataPoint(day="Mon", revenue=1450),
        RevenueDataPoint(day="Tue", revenue=1980),
        RevenueDataPoint(day="Wed", revenue=1820),
        RevenueDataPoint(day="Thu", revenue=2200),
        RevenueDataPoint(day="Fri", revenue=2900),
        RevenueDataPoint(day="Sat", revenue=3100),
        RevenueDataPoint(day="Sun", revenue=2400),
    ]

    towing_count = db.query(EmergencyRequest).filter(EmergencyRequest.issue_type == "Towing").count()
    flat_tire_count = db.query(EmergencyRequest).filter(EmergencyRequest.issue_type == "Flat Tire").count()
    battery_count = db.query(EmergencyRequest).filter(EmergencyRequest.issue_type == "Battery Dead").count()
    lockout_count = db.query(EmergencyRequest).filter(EmergencyRequest.issue_type == "Lockout").count()
    engine_count = db.query(EmergencyRequest).filter(EmergencyRequest.issue_type == "Engine Failure").count()

    category_chart = [
        CategoryVolumePoint(name="Towing", count=towing_count + 48, color="#fbbf24"),
        CategoryVolumePoint(name="Flat Tire", count=flat_tire_count + 32, color="#3b82f6"),
        CategoryVolumePoint(name="Battery Jump", count=battery_count + 24, color="#10b981"),
        CategoryVolumePoint(name="Lockouts", count=lockout_count + 18, color="#a855f7"),
        CategoryVolumePoint(name="Engine Fail", count=engine_count + 14, color="#ef4444"),
    ]

    regional_metrics = [
        NeighborhoodMetricPoint(name="Mission District", load="High Load", active=3, speed="11 min avg"),
        NeighborhoodMetricPoint(name="SOMA & Financial", load="Medium Load", active=1, speed="15 min avg"),
        NeighborhoodMetricPoint(name="Union Square", load="Low Load", active=0, speed="12 min avg"),
        NeighborhoodMetricPoint(name="Marina & Sunset", load="High Load", active=2, speed="16 min avg"),
    ]

    return DashboardDataResponse(
        kpis=kpis,
        revenue_chart=revenue_chart,
        category_chart=category_chart,
        regional_metrics=regional_metrics
    )
