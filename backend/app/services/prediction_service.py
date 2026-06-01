import sys
import os

# =========================================================
# ADD ML PATH
# =========================================================
from ml.scripts.predict import (
    predict_carbon_footprint
)


# =========================================================
# IMPORT ML PREDICTION FUNCTION
# =========================================================


# =========================================================
# IMPORT RECOMMENDATION SERVICE
# =========================================================

from app.services.recommendation_service import (
    generate_recommendations
)

# =========================================================
# FEATURE ENGINEERING
# =========================================================

def create_engineered_features(user_data):

    household_size = max(
        user_data["household_size"],
        1
    )

    user_data["transport_intensity"] = (
        user_data["weekly_travel_km"] /
        household_size
    )

    user_data["energy_per_person"] = (
        user_data["monthly_electricity_kwh"] /
        household_size
    )

    green_score = 0

    if user_data["recycling_habit"] == "Yes":
        green_score += 3

    if user_data["sustainable_product_usage"] == "Yes":
        green_score += 3

    green_score += (
        user_data["sustainability_event_participation"]
    )

    green_score += (
        user_data["tree_plantation_frequency"]
    )

    user_data["green_habit_score"] = (
        green_score
    )

    consumption_index = (

        user_data["monthly_clothing_spend"] / 1000 +

        user_data["electronic_purchase_frequency"] * 2
    )

    user_data["consumption_index"] = (
        consumption_index
    )

    return user_data

# =========================================================
# MAIN PREDICTION SERVICE
# =========================================================

def process_prediction(user_data):

    # =====================================================
    # ENGINEER FEATURES
    # =====================================================

    processed_data = create_engineered_features(
        user_data
    )

    # =====================================================
    # ML PREDICTION
    # =====================================================

    prediction_result = predict_carbon_footprint(
        processed_data
    )

    # =====================================================
    # GENERATE RECOMMENDATIONS
    # =====================================================

    recommendations = generate_recommendations(
        processed_data
    )

    # =====================================================
    # FINAL RESPONSE
    # =====================================================

    response = {

        "predicted_carbon_kg_per_month":
            prediction_result[
                "predicted_carbon_kg_per_month"
            ],

        "emission_category":
            prediction_result[
                "emission_category"
            ],

        "recommendations":
            recommendations
    }

    return response