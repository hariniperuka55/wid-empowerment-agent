from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def login(phone="9999900000"):
    r = client.post("/auth/otp/verify", json={"phone": phone, "otp": "123456"})
    assert r.status_code == 200
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


def test_health():
    assert client.get("/health").json() == {"status": "ok"}


def test_bad_otp():
    assert client.post("/auth/otp/verify", json={"phone": "9999900000", "otp": "000000"}).status_code == 400


def test_requires_auth():
    assert client.get("/profile").status_code == 401


def test_chat_asks_for_missing_info_then_returns_cards():
    h = login()
    assert "age" in client.post("/chat", json={"message": "hi"}, headers=h).json()["needs_more_info"]
    client.put("/profile", json={"age": 30, "state": "Telangana", "occupation": "tailor",
                                 "income_band": "low"}, headers=h)
    r = client.post("/chat", json={"message": "loan options?"}, headers=h).json()
    assert r["cards"] and r["citations"]


def test_plan_calculator():
    h = login()
    r = client.post("/plans", json={"monthly_income": 20000, "monthly_expenses": 12000,
                                    "target_amount": 24000, "months": 12}, headers=h).json()
    assert r["monthly_saving_needed"] == 2000 and r["emergency_fund_target"] == 72000 and r["affordable"]


def test_user_isolation_on_plans():
    a, b = login("1111111111"), login("2222222222")
    pid = client.post("/plans", json={"monthly_income": 20000, "monthly_expenses": 10000,
                                      "target_amount": 12000, "months": 12}, headers=a).json()["id"]
    assert client.get(f"/plans/{pid}", headers=a).status_code == 200
    assert client.get(f"/plans/{pid}", headers=b).status_code == 404


def test_delete_me_clears_profile():
    h = login("3333333333")
    client.put("/profile", json={"age": 40}, headers=h)
    client.delete("/me", headers=h)
    assert client.get("/profile", headers=h).json()["age"] is None
