from typing import Literal, Optional
from pydantic import BaseModel, Field


class OtpRequest(BaseModel):
    phone: str = Field(min_length=10, max_length=15)


class OtpVerify(BaseModel):
    phone: str
    otp: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class Profile(BaseModel):
    language: str = "en"
    age: Optional[int] = Field(default=None, ge=0, le=120)
    state: Optional[str] = None
    district: Optional[str] = None
    occupation: Optional[str] = None
    income_band: Optional[str] = None
    category: Optional[str] = None
    education: Optional[str] = None
    dependents: Optional[int] = Field(default=None, ge=0)
    savings_band: Optional[str] = None
    goals: list[str] = []


class Citation(BaseModel):
    title: str
    url: str
    section: Optional[str] = None


class Card(BaseModel):
    type: Literal["scheme", "plan", "checklist"]
    id: str
    status: Optional[str] = None
    reasons: list[str] = []


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    language: str = "en"


class ChatResponse(BaseModel):
    reply: str
    language: str
    citations: list[Citation] = []
    cards: list[Card] = []
    needs_more_info: list[str] = []


class Scheme(BaseModel):
    id: str
    name: str
    category: str
    benefit: str
    documents: list[str]
    how_to_apply: str
    source_url: str
    last_verified: str


class EligibilityResult(BaseModel):
    scheme_id: str
    scheme_name: str
    status: Literal["eligible", "not_eligible", "need_more_info"]
    reasons: list[str]


class PlanRequest(BaseModel):
    goal: str = "start_business"
    monthly_income: float = Field(gt=0)
    monthly_expenses: float = Field(ge=0)
    target_amount: float = Field(gt=0)
    months: int = Field(gt=0, le=600)


class Plan(BaseModel):
    id: str
    goal: str
    emergency_fund_target: float
    monthly_saving_needed: float
    affordable: bool
    chart: dict
    assumptions: list[str]


class Checklist(BaseModel):
    scheme_id: str
    documents: list[str]
    steps: list[str]
    where_to_apply: str


class ConsentRequest(BaseModel):
    purpose: str
    granted: bool
