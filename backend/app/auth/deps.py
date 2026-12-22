from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

bearer = HTTPBearer(auto_error=False)
MOCK_PREFIX = "mock-token-"


def make_mock_token(phone: str) -> str:
    return f"{MOCK_PREFIX}{phone}"


def current_user(cred: HTTPAuthorizationCredentials | None = Depends(bearer)) -> str:
    """Mock auth: token is 'mock-token-<phone>'. Replaced by real JWT in the auth phase."""
    if cred is None or not cred.credentials.startswith(MOCK_PREFIX):
        raise HTTPException(status_code=401, detail="Not authenticated")
    return cred.credentials[len(MOCK_PREFIX):]
