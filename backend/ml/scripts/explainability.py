import pandas as pd
import shap
import joblib
import matplotlib.pyplot as plt

from preprocess import (
    load_dataset,
    prepare_features_targets
)

# =========================================================
# LOAD DATASET
# =========================================================

DATASET_PATH = r"../data/greengauge_dataset.csv"

print("Loading dataset...")

df = load_dataset(DATASET_PATH)

# =========================================================
# PREPARE FEATURES
# =========================================================

X, y_reg, y_clf = prepare_features_targets(df)

# =========================================================
# LOAD TRAINED MODEL
# =========================================================

MODEL_PATH = r"../models/regression_model.pkl"

print("Loading trained model...")

pipeline = joblib.load(MODEL_PATH)

# =========================================================
# EXTRACT COMPONENTS
# =========================================================

preprocessor = pipeline.named_steps['preprocessor']

model = pipeline.named_steps['model']

# =========================================================
# TRANSFORM DATA
# =========================================================

print("Transforming data...")

X_transformed = preprocessor.transform(X)

# =========================================================
# FEATURE NAMES
# =========================================================

feature_names = preprocessor.get_feature_names_out()

# =========================================================
# CREATE SHAP EXPLAINER
# =========================================================

print("Creating SHAP explainer...")

explainer = shap.Explainer(
    model,
    X_transformed
)

# =========================================================
# GENERATE SHAP VALUES
# =========================================================

print("Generating SHAP values...")

sample_size = 500

X_sample = X_transformed[:sample_size]

shap_values = explainer(X_sample)

# =========================================================
# SUMMARY PLOT
# =========================================================

print("Generating summary plot...")

plt.figure()

shap.summary_plot(
    shap_values,
    X_sample,
    feature_names=feature_names,
    show=False
)

plt.tight_layout()

plt.savefig(
    "../models/shap_summary.png",
    bbox_inches='tight'
)

print("SHAP summary plot saved!")

# =========================================================
# BAR PLOT
# =========================================================

plt.figure()

shap.plots.bar(
    shap_values,
    show=False
)

plt.tight_layout()

plt.savefig(
    "../models/shap_bar.png",
    bbox_inches='tight'
)

print("SHAP bar plot saved!")

print("\nExplainability analysis completed!")