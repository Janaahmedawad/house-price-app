from fastapi.testclient import TestClient

from app.main import app


def test_predict_happy_path():
    payload = {
        "location": "mumbai",
        "carpet_area_sqft": 800,
        "floor_num": 3,
        "bathroom_num": 2,
        "balcony_num": 1,
        "Furnishing": "Semi-Furnished",
        "Transaction": "New Property",
        "Ownership": "Freehold",
        "facing": "East",
    }

    with TestClient(app) as client:
        response = client.post("/predict", json=payload)

    assert response.status_code == 200

    data = response.json()

    assert "predicted_price" in data
    assert isinstance(data["predicted_price"], float)
    assert data["predicted_price"] > 0


def test_predict_invalid_input():
    payload = {
        "location": "mumbai",
        "carpet_area_sqft": -100,
        "floor_num": 3,
        "bathroom_num": 2,
        "balcony_num": 1,
        "Furnishing": "Semi-Furnished",
        "Transaction": "New Property",
        "Ownership": "Freehold",
        "facing": "East",
    }

    with TestClient(app) as client:
        response = client.post("/predict", json=payload)

    assert response.status_code == 422