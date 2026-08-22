import pandas as pd

from app.schemas.prediction import PredictionRequest


def prepare_input(data: PredictionRequest) -> pd.DataFrame:
    return pd.DataFrame(
        [{
            "carpet_area_sqft": data.carpet_area_sqft,
            "floor_num": data.floor_num,
            "bathroom_num": data.bathroom_num,
            "balcony_num": data.balcony_num,
            "location_grouped": data.location,
            "Furnishing": data.Furnishing,
            "Transaction": data.Transaction,
            "Ownership": data.Ownership,
            "facing": data.facing,
        }]
    )