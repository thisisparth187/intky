from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_mentor_health() -> None:
    response = client.get("/mentor/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "module": "mentor"}


def test_mentor_profile_hello() -> None:
    response = client.get("/mentor/profile")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Dr. Ananya Sharma"
    assert data["department"] == "Computer Science & AI"
