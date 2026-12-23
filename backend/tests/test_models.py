import os
import subprocess
import sys

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.db.base import Base
from app.db.models import AuditLog, Consent, Conversation, Message, PlanRow, ProfileRow, User
from app.db.session import get_db
from app.main import app


@pytest.fixture()
def db():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        yield session


def make_user(db, h="hash1"):
    u = User(phone_hash=h, phone_last4="0000")
    db.add(u)
    db.commit()
    return u


def test_create_user_with_profile(db):
    u = make_user(db)
    db.add(ProfileRow(user_id=u.id, age=30, state="Telangana", goals=["start_business"]))
    db.commit()
    row = db.scalars(select(ProfileRow)).one()
    assert row.age == 30 and row.goals == ["start_business"]


def test_deleting_user_removes_all_their_data(db):
    u = make_user(db)
    db.add(ProfileRow(user_id=u.id, age=30))
    db.add(Consent(user_id=u.id, purpose="data_processing", granted=True))
    conv = Conversation(user_id=u.id)
    conv.messages.append(Message(role="user", text="hello"))
    db.add(conv)
    db.add(PlanRow(id="plan_1", user_id=u.id, goal="g", inputs={}, outputs={}))
    db.add(AuditLog(user_id=u.id, action="login"))
    db.commit()

    db.delete(u)
    db.commit()

    for model in (ProfileRow, Consent, Conversation, Message, PlanRow):
        assert db.scalars(select(model)).all() == []
    # the audit record survives on purpose
    assert len(db.scalars(select(AuditLog)).all()) == 1


def test_phone_hash_must_be_unique(db):
    make_user(db, "same")
    db.add(User(phone_hash="same", phone_last4="1111"))
    with pytest.raises(Exception):
        db.commit()


def test_health_db_endpoint(db):
    app.dependency_overrides[get_db] = lambda: db
    try:
        assert TestClient(app).get("/health/db").json() == {"database": "ok"}
    finally:
        app.dependency_overrides.clear()


def test_migration_runs_up_and_down(tmp_path):
    env = {**os.environ, "DATABASE_URL": f"sqlite:///{tmp_path}/m.db"}
    for cmd in (["upgrade", "head"], ["downgrade", "base"]):
        r = subprocess.run([sys.executable, "-m", "alembic", *cmd], env=env, capture_output=True, text=True)
        assert r.returncode == 0, r.stderr
