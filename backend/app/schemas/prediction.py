from pydantic import BaseModel, Field


class PredictionRequest(BaseModel):
    location: str
    carpet_area_sqft: float = Field(gt=0)
    floor_num: int
    bathroom_num: int
    balcony_num: int
    Furnishing: str
    Transaction: str
    Ownership: str
    facing: str


class PredictionResponse(BaseModel):
    predicted_price: float