from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_student_health() -> None:
    response = client.get("/student/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "module": "student"}


def test_student_profile_and_recommendations_hello() -> None:
    profile_resp = client.get("/student/profile")
    assert profile_resp.status_code == 200
    assert profile_resp.json()["name"] == "Alex Kumar"

    recs_resp = client.get("/student/recommendations")
    assert recs_resp.status_code == 200
    recs = recs_resp.json()
    assert len(recs) >= 1
    assert 0.0 <= recs[0]["match"]["score"] <= 1.0
