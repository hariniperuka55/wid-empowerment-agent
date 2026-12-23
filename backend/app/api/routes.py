from uuid import uuid4
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.auth.deps import current_user, make_mock_token
from app.mock_data import CHECKLIST_STEPS, SCHEMES
from app.schemas import (Card, ChatRequest, ChatResponse, Checklist, Citation, ConsentRequest,
                         EligibilityResult, OtpRequest, OtpVerify, Plan, PlanRequest, Profile,
                         Scheme, TokenResponse)

router = APIRouter()

# In-memory stores for the mock phase only. Replaced by Postgres with row-level security.
PROFILES: dict[str, Profile] = {}
PLANS: dict[str, tuple[str, Plan]] = {}
CONSENTS: dict[str, list[dict]] = {}

MOCK_OTP = "123456"


@router.get("/health", tags=["system"])
def health():
    return {"status": "ok"}


@router.get("/health/db", tags=["system"])
def health_db(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"database": "ok"}


# ---- auth ----
@router.post("/auth/otp/request", tags=["auth"])
def otp_request(body: OtpRequest):
    return {"sent": True, "note": f"Mock mode: use OTP {MOCK_OTP}"}


@router.post("/auth/otp/verify", response_model=TokenResponse, tags=["auth"])
def otp_verify(body: OtpVerify):
    if body.otp != MOCK_OTP:
        raise HTTPException(status_code=400, detail="Invalid OTP")
    token = make_mock_token(body.phone)
    return TokenResponse(access_token=token, refresh_token=f"refresh-{token}")


# ---- profile ----
@router.get("/profile", response_model=Profile, tags=["profile"])
def get_profile(user: str = Depends(current_user)):
    return PROFILES.get(user, Profile())


@router.put("/profile", response_model=Profile, tags=["profile"])
def put_profile(body: Profile, user: str = Depends(current_user)):
    PROFILES[user] = body
    return body


# ---- chat (mock agent) ----
@router.post("/chat", response_model=ChatResponse, tags=["chat"])
def chat(body: ChatRequest, user: str = Depends(current_user)):
    profile = PROFILES.get(user, Profile())
    missing = [f for f in ("age", "state", "occupation", "income_band") if getattr(profile, f) is None]
    if missing:
        return ChatResponse(
            reply="To find the right schemes for you, I need a few details first.",
            language=body.language, needs_more_info=missing)
    return ChatResponse(
        reply="(mock) You may qualify for these schemes. Details and sources are below.",
        language=body.language,
        citations=[Citation(title="Mock scheme guidelines", url="https://example.org/mudra", section="Eligibility")],
        cards=[Card(type="scheme", id=SCHEMES[0].id, status="eligible",
                    reasons=["age in range", "non-farm micro enterprise"]),
               Card(type="scheme", id=SCHEMES[2].id, status="need_more_info",
                    reasons=["bank account status unknown"])])


# ---- schemes ----
@router.get("/schemes", response_model=list[Scheme], tags=["schemes"])
def list_schemes():
    return SCHEMES


@router.get("/schemes/{scheme_id}", response_model=Scheme, tags=["schemes"])
def get_scheme(scheme_id: str):
    for s in SCHEMES:
        if s.id == scheme_id:
            return s
    raise HTTPException(status_code=404, detail="Scheme not found")


@router.post("/eligibility/check", response_model=list[EligibilityResult], tags=["schemes"])
def eligibility(user: str = Depends(current_user)):
    return [EligibilityResult(scheme_id=s.id, scheme_name=s.name, status="need_more_info",
                              reasons=["mock result"]) for s in SCHEMES]


# ---- plans (simple real calculator, replaced by planner module later) ----
@router.post("/plans", response_model=Plan, tags=["plans"])
def create_plan(body: PlanRequest, user: str = Depends(current_user)):
    saving = round(body.target_amount / body.months, 2)
    surplus = body.monthly_income - body.monthly_expenses
    plan = Plan(
        id=f"plan_{uuid4().hex[:8]}", goal=body.goal,
        emergency_fund_target=round(body.monthly_expenses * 6, 2),
        monthly_saving_needed=saving,
        affordable=saving <= surplus * 0.6,
        chart={"labels": list(range(1, min(body.months, 24) + 1)),
               "cumulative_savings": [round(saving * m, 2) for m in range(1, min(body.months, 24) + 1)]},
        assumptions=["No interest included", "Emergency fund = 6 months of expenses",
                     "Saving should stay under 60% of monthly surplus"])
    PLANS[plan.id] = (user, plan)
    return plan


@router.get("/plans/{plan_id}", response_model=Plan, tags=["plans"])
def get_plan(plan_id: str, user: str = Depends(current_user)):
    owner_plan = PLANS.get(plan_id)
    if owner_plan is None or owner_plan[0] != user:
        raise HTTPException(status_code=404, detail="Plan not found")
    return owner_plan[1]


# ---- checklist ----
@router.get("/checklists/{scheme_id}", response_model=Checklist, tags=["schemes"])
def checklist(scheme_id: str, user: str = Depends(current_user)):
    for s in SCHEMES:
        if s.id == scheme_id:
            return Checklist(scheme_id=s.id, documents=s.documents,
                             steps=CHECKLIST_STEPS, where_to_apply=s.how_to_apply)
    raise HTTPException(status_code=404, detail="Scheme not found")


# ---- consent and deletion ----
@router.post("/consent", tags=["privacy"])
def consent(body: ConsentRequest, user: str = Depends(current_user)):
    CONSENTS.setdefault(user, []).append(body.model_dump())
    return {"recorded": True}


@router.delete("/me", tags=["privacy"])
def delete_me(user: str = Depends(current_user)):
    PROFILES.pop(user, None)
    CONSENTS.pop(user, None)
    for pid in [p for p, (u, _) in PLANS.items() if u == user]:
        PLANS.pop(pid)
    return {"deleted": True}
