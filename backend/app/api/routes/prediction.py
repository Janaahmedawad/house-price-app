from fastapi import APIRouter, Request

from app.schemas.prediction import (
    PredictionRequest,
    PredictionResponse,
)
from app.services.inference import predict_price
from app.services.preprocessing import prepare_input


router = APIRouter()


@router.get("/health")
def health():
    return {"status": "ok"}


@router.post(
    "/predict",
    response_model=PredictionResponse,
)
def predict(
    data: PredictionRequest,
    request: Request,
):
    input_data = prepare_input(data)

    prediction = predict_price(
        request.app.state.model,
        input_data,
    )

    return {
        "predicted_price": prediction
    }