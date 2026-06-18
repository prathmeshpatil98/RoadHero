from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings

# Database imports
from .database.session import engine, SessionLocal
from .database import base
from .utils.seeder import seed_database

# Router imports
from .api.routers import auth, dashboard, live_ops, requests, mechanics, customers, payments, reviews, reports, settings as api_settings

# Initialize all database tables (simple sqlite/postgres auto-creation)
base.Base.metadata.create_all(bind=engine)

# Run seeding context
db = SessionLocal()
try:
    seed_database(db)
finally:
    db.close()

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Python FastAPI backend command center for RoadHero dispatch automation and operations metrics.",
    version="1.0.0",
    openapi_url=f"{settings.API_STR}/openapi.json",
    docs_url=f"{settings.API_STR}/docs",
    redoc_url=f"{settings.API_STR}/redoc"
)

# CORS Policy configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[str(origin).rstrip("/") for origin in settings.BACKEND_CORS_ORIGINS],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Router registration
app.include_router(auth.router, prefix=settings.API_STR)
app.include_router(dashboard.router, prefix=settings.API_STR)
app.include_router(live_ops.router, prefix=settings.API_STR)
app.include_router(requests.router, prefix=settings.API_STR)
app.include_router(mechanics.router, prefix=settings.API_STR)
app.include_router(customers.router, prefix=settings.API_STR)
app.include_router(payments.router, prefix=settings.API_STR)
app.include_router(reviews.router, prefix=settings.API_STR)
app.include_router(reports.router, prefix=settings.API_STR)
app.include_router(api_settings.router, prefix=settings.API_STR)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "RoadHero Enterprise Operations Command API",
        "docs": f"{settings.API_STR}/docs"
    }
