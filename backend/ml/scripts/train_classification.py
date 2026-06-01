import pandas as pd
import numpy as np

from sklearn.model_selection import train_test_split

from sklearn.linear_model import LogisticRegression

from sklearn.ensemble import RandomForestClassifier

from xgboost import XGBClassifier

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix
)

import joblib

from preprocess import (
    load_dataset,
    prepare_features_targets,
    identify_column_types,
    create_preprocessor
)

from sklearn.pipeline import Pipeline

from sklearn.preprocessing import LabelEncoder


# =========================================================
# LOAD DATASET
# =========================================================

DATASET_PATH = r"../data/greengauge_dataset.csv"

print("Loading dataset...")

df = load_dataset(DATASET_PATH)


# =========================================================
# PREPARE FEATURES & TARGETS
# =========================================================

print("Preparing features and targets...")

X, y_reg, y_clf = prepare_features_targets(df)


# =========================================================
# ENCODE TARGET LABELS
# =========================================================

label_encoder = LabelEncoder()

y_clf_encoded = label_encoder.fit_transform(y_clf)

# Save label encoder
joblib.dump(
    label_encoder,
    r"../models/label_encoder.pkl"
)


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
        y_clf_encoded,
        test_size=0.2,
        random_state=42
    )
)


# =========================================================
# DEFINE MODELS
# =========================================================

models = {

    "Logistic Regression": LogisticRegression(
        max_iter=1000
    ),

    "Random Forest": RandomForestClassifier(
        n_estimators=100,
        random_state=42
    ),

    "XGBoost": XGBClassifier(
        n_estimators=100,
        learning_rate=0.1,
        max_depth=6,
        random_state=42,
        eval_metric='mlogloss'
    )
}


# =========================================================
# TRAIN & EVALUATE
# =========================================================

results = []

best_model = None
best_accuracy = -1

for model_name, model in models.items():

    print(f"\nTraining {model_name}...")

    pipeline = Pipeline([

        ('preprocessor', preprocessor),

        ('model', model)

    ])

    # Train
    pipeline.fit(X_train, y_train)

    # Predict
    y_pred = pipeline.predict(X_test)

    # Metrics
    accuracy = accuracy_score(y_test, y_pred)

    precision = precision_score(
        y_test,
        y_pred,
        average='weighted'
    )

    recall = recall_score(
        y_test,
        y_pred,
        average='weighted'
    )

    f1 = f1_score(
        y_test,
        y_pred,
        average='weighted'
    )

    print(f"Accuracy : {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall   : {recall:.4f}")
    print(f"F1 Score : {f1:.4f}")

    print("\nClassification Report:")

    print(
        classification_report(
            y_test,
            y_pred
        )
    )

    print("\nConfusion Matrix:")

    print(
        confusion_matrix(
            y_test,
            y_pred
        )
    )

    # Store results
    results.append({

        "Model": model_name,

        "Accuracy": round(accuracy, 4),

        "Precision": round(precision, 4),

        "Recall": round(recall, 4),

        "F1 Score": round(f1, 4)

    })

    # Save best model
    if accuracy > best_accuracy:

        best_accuracy = accuracy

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

MODEL_PATH = r"../models/classification_model.pkl"

joblib.dump(best_model, MODEL_PATH)

print("\nBest classification model saved!")

print(MODEL_PATH)