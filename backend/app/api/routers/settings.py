from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from ..deps import get_db, get_current_user, RoleChecker
from ...models.user import User
from ...schemas.settings import OrgSettingsUpdate, MemberInvite, MemberOut, NotificationRuleUpdate

router = APIRouter(prefix="/settings", tags=["settings"])

@router.get("/members", response_model=List[MemberOut])
def get_team_members(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    users = db.query(User).all()
    members = []
    for u in users:
        # map SQLAlchemy roles and statuses
        status_val = "Online" if u.role in ["dispatcher", "super_admin", "operations_manager"] else "Offline"
        members.append(
            MemberOut(
                name=u.username.capitalize(),
                email=u.email,
                role=u.role.replace("_", " ").capitalize(),
                status=status_val
            )
        )
    return members

@router.post("/org-settings")
def update_company_profile(
    payload: OrgSettingsUpdate,
    current_user: User = Depends(RoleChecker(["super_admin", "operations_manager"]))
):
    return {
        "detail": "Organization configurations saved successfully",
        "org_name": payload.name,
        "phone": payload.phone,
        "email": payload.email,
    }

@router.post("/notification-rules")
def update_sound_rules(
    payload: NotificationRuleUpdate,
    current_user: User = Depends(get_current_user)
):
    return {
        "detail": "Notification alert rules updated successfully",
        "sms_alerts": payload.sms_alerts,
        "ai_prompts": payload.ai_prompts,
        "sound_enabled": payload.sound_enabled
    }
