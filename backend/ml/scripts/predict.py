import joblib
import pandas as pd
import os

# =========================================

# MODEL PATHS

# =========================================

BASE_DIR = os.path.dirname(__file__)

MODELS_DIR = os.path.abspath(
    os.path.join(BASE_DIR, "../models")
)

REGRESSION_MODEL_PATH = os.path.join(
    MODELS_DIR,
    "regression_model.pkl"
)

CLASSIFICATION_MODEL_PATH = os.path.join(
    MODELS_DIR,
    "classification_model.pkl"
)

LABEL_ENCODER_PATH = os.path.join(
    MODELS_DIR,
    "label_encoder.pkl"
)

# =========================================

# LOAD MODELS

# =========================================

print("Loading ML models...")

regression_model = joblib.load(
    REGRESSION_MODEL_PATH
)

classification_model = joblib.load(
    CLASSIFICATION_MODEL_PATH
)

label_encoder = joblib.load(
    LABEL_ENCODER_PATH
)

print("Models loaded successfully!")

# =========================================

# PREDICTION FUNCTION

# =========================================

def predict_carbon_footprint(user_input):

    input_df = pd.DataFrame([user_input])

    # Regression prediction

    carbon_prediction = regression_model.predict(
        input_df
    )[0]

    carbon_prediction = round(
        float(carbon_prediction),
        2
    )

    # Classification prediction

    category_encoded = classification_model.predict(
        input_df
    )[0]

    category = label_encoder.inverse_transform(
        [category_encoded]
    )[0]

    return {

        "predicted_carbon_kg_per_month":
            carbon_prediction,

        "emission_category":
            category
    }