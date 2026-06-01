import firebase_admin

from firebase_admin import credentials
from firebase_admin import firestore

import os

# =========================================================
# FIREBASE INIT
# =========================================================

BASE_DIR = os.path.dirname(__file__)

FIREBASE_KEY_PATH = os.path.abspath(
    os.path.join(
        BASE_DIR,
        "../core/firebase_key.json"
    )
)

if not firebase_admin._apps:

    cred = credentials.Certificate(
        FIREBASE_KEY_PATH
    )

    firebase_admin.initialize_app(cred)

# =========================================================
# FIRESTORE CLIENT
# =========================================================

db = firestore.client()

# =========================================================
# SAVE PREDICTION
# =========================================================

def save_prediction(
    user_id,
    input_data,
    prediction_result
):

    prediction_data = {

        "user_id": user_id,
        "input_data": input_data,

        "prediction_result": prediction_result,
        "timestamp":firestore.SERVER_TIMESTAMP


    }

    db.collection(
        "predictions"
    ).add(prediction_data)

    return {
        "success": True
    }