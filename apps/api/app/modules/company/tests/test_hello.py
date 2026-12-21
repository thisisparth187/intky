from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_company_health() -> None:
    response = client.get("/company/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "module": "company"}


def test_company_problems_hello() -> None:
    response = client.get("/company/problems")
    assert response.status_code == 200
    items = response.json()
    assert isinstance(items, list)
    assert len(items) >= 1
