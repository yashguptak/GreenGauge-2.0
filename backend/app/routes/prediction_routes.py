from fastapi import APIRouter

from app.schemas.prediction_schema import (
    PredictionRequest,
    PredictionResponse
)

from app.services.prediction_service import (
    process_prediction
)

from app.services.firebase_service import (
    save_prediction
)

# =========================================================
# ROUTER
# =========================================================

router = APIRouter()

# =========================================================
# PREDICTION ENDPOINT
# =========================================================

@router.post(
    "/predict",
    response_model=PredictionResponse
)

async def predict_carbon(
    request: PredictionRequest
):

    # =====================================================
    # REQUEST DATA
    # =====================================================

    user_data = request.dict()

    # =====================================================
    # ML PREDICTION
    # =====================================================

    result = process_prediction(
        user_data
    )

    # =====================================================
    # SAVE TO FIREBASE
    # =====================================================

    user_id = request.user_id

    #save_prediction(

        #user_id=user_id,

        #input_data=request.dict(),

        #prediction_result=result
    #)

    # =====================================================
    # RETURN RESPONSE
    # =====================================================

    return result