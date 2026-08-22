import numpy as np


def predict_price(model, input_data):
    prediction_log = model.predict(input_data)

    prediction = np.expm1(prediction_log[0])

    return float(prediction)