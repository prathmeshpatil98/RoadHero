from pydantic import BaseModel, EmailStr
from typing import Optional, List

class OrgSettingsUpdate(BaseModel):
    name: str
    phone: str
    email: EmailStr
    appearance_preset: Optional[str] = "RoadHero Dark"

class MemberInvite(BaseModel):
    name: str
    email: EmailStr
    role: str # super_admin, operations_manager, dispatcher, support

class MemberOut(BaseModel):
    name: str
    email: EmailStr
    role: str
    status: str # Online, Offline

class NotificationRuleUpdate(BaseModel):
    sms_alerts: bool
    ai_prompts: bool
    sound_enabled: bool
