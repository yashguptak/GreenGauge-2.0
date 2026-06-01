import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split

from sklearn.linear_model import LinearRegression

from sklearn.ensemble import RandomForestRegressor

from xgboost import XGBRegressor

from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

import joblib

from preprocess import (
    load_dataset,
    prepare_features_targets,
    identify_column_types,
    create_preprocessor
)

from sklearn.pipeline import Pipeline


# =========================================================
# LOAD DATASET
# =========================================================

DATASET_PATH = r"../data/greengauge_dataset.csv"

print("Loading dataset...")

df = load_dataset(DATASET_PATH)


# =========================================================
# PREPARE FEATURES & TARGET
# =========================================================

print("Preparing features and target...")

X, y_reg, y_clf = prepare_features_targets(df)


# =========================================================
# IDENTIFY COLUMN TYPES
# =========================================================

numerical_cols, categorical_cols = (
    identify_column_types(X)
)


# =========================================================
# CREATE PREPROCESSOR
# =========================================================

print("Creating preprocessor...")

preprocessor = create_preprocessor(
    numerical_cols,
    categorical_cols
)


# =========================================================
# TRAIN TEST SPLIT
# =========================================================

X_train, X_test, y_train, y_test = (
    train_test_split(
        X,
        y_reg,
        test_size=0.2,
        random_state=42
    )
)


# =========================================================
# DEFINE MODELS
# =========================================================

models = {

    "Linear Regression": LinearRegression(),

    "Random Forest": RandomForestRegressor(
        n_estimators=100,
        random_state=42
    ),

    "XGBoost": XGBRegressor(
        n_estimators=100,
        learning_rate=0.1,
        max_depth=6,
        random_state=42
    )
}


# =========================================================
# TRAIN & EVALUATE
# =========================================================

results = []

best_model = None
best_r2 = -1

for model_name, model in models.items():

    print(f"\nTraining {model_name}...")

    # Create full pipeline
    pipeline = Pipeline([

        ('preprocessor', preprocessor),

        ('model', model)

    ])

    # Train
    pipeline.fit(X_train, y_train)

    # Predict
    y_pred = pipeline.predict(X_test)

    # Metrics
    mae = mean_absolute_error(y_test, y_pred)

    rmse = np.sqrt(
        mean_squared_error(y_test, y_pred)
    )

    r2 = r2_score(y_test, y_pred)

    print(f"MAE  : {mae:.2f}")
    print(f"RMSE : {rmse:.2f}")
    print(f"R2   : {r2:.4f}")

    # Store results
    results.append({

        "Model": model_name,

        "MAE": round(mae, 2),

        "RMSE": round(rmse, 2),

        "R2": round(r2, 4)

    })

    # Track best model
    if r2 > best_r2:

        best_r2 = r2

        best_model = pipeline


# =========================================================
# RESULTS TABLE
# =========================================================

results_df = pd.DataFrame(results)

print("\n==============================")
print("MODEL COMPARISON")
print("==============================")

print(results_df)


# =========================================================
# SAVE BEST MODEL
# =========================================================

MODEL_PATH = r"../models/regression_model.pkl"

joblib.dump(best_model, MODEL_PATH)

print(f"\nBest regression model saved at:")
print(MODEL_PATH)