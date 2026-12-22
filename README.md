# Women's Economic Empowerment Agent (Women in Data Hackathon)

Backend: FastAPI. Frontend: see `frontend/`. Full brief: `docs/`.

## Run locally
```bash
cp .env.example .env
docker compose up --build
```
API docs (give this URL to the frontend teammate): http://localhost:8000/docs

## Without Docker
```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
pytest -q
```

## Mock mode
Phase 1 endpoints return fake data in the final response shape.
- Any phone number works. The OTP is always `123456`.
- Send the returned `access_token` as `Authorization: Bearer <token>`.

## Git workflow
Branch per task (`feat/...`), pull request, one review, merge to `main`. Never commit `.env`.
Changes to API request/response shapes must be discussed first and noted in `docs/`.
