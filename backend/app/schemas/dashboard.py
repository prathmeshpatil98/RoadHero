from pydantic import BaseModel
from typing import List, Optional

class KpiDashboard(BaseModel):
    total_requests: int
    active_rescues: int
    available_mechanics: int
    busy_mechanics: int
    offline_mechanics: int
    today_revenue: float
    satisfaction_rate: float
    avg_response_time_minutes: float

class RevenueDataPoint(BaseModel):
    day: str
    revenue: float

class CategoryVolumePoint(BaseModel):
    name: str
    count: int
    color: str

class NeighborhoodMetricPoint(BaseModel):
    name: str
    load: str
    active: int
    speed: str

class DashboardDataResponse(BaseModel):
    kpis: KpiDashboard
    revenue_chart: List[RevenueDataPoint]
    category_chart: List[CategoryVolumePoint]
    regional_metrics: List[NeighborhoodMetricPoint]
