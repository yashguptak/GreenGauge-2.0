import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import (
    OneHotEncoder,
    StandardScaler
)

import joblib


# =========================================================
# LOAD DATASET
# =========================================================

def load_dataset(path):
    df = pd.read_csv(path)
    return df


df = load_dataset(r"C:\Users\Dell\Desktop\GreenGaugeMajor\backend\ml\data\greengauge_dataset.csv")

# =========================================================
# PREPARE FEATURES & TARGETS
# =========================================================

def prepare_features_targets(df):

    # Drop unnecessary columns
    drop_columns = [
        'user_id',
        'timestamp',
        'persona',

    # leakage columns
    'transport_emission',
    'electricity_emission',
    'diet_emission',
    'shopping_emission',
    'waste_emission',
    'green_reduction'
]


    df = df.drop(columns=drop_columns)

    # Regression target
    y_reg = df['total_carbon_kg_per_month']

    # Classification target
    y_clf = df['emission_category']

    # Features
    X = df.drop(columns=[
        'total_carbon_kg_per_month',
        'emission_category'
    ])

    return X, y_reg, y_clf


# =========================================================
# IDENTIFY FEATURE TYPES
# =========================================================

def identify_column_types(X):

    numerical_cols = X.select_dtypes(
        include=['int64', 'float64']
    ).columns.tolist()

    categorical_cols = X.select_dtypes(
        include=['object']
    ).columns.tolist()

    return numerical_cols, categorical_cols


# =========================================================
# CREATE PREPROCESSOR
# =========================================================

def create_preprocessor(
    numerical_cols,
    categorical_cols
):

    # Numerical pipeline
    numeric_transformer = Pipeline(steps=[
        ('scaler', StandardScaler())
    ])

    # Categorical pipeline
    categorical_transformer = Pipeline(steps=[
        (
            'encoder',
            OneHotEncoder(
                handle_unknown='ignore'
            )
        )
    ])

    # Combine pipelines
    preprocessor = ColumnTransformer(
        transformers=[

            (
                'num',
                numeric_transformer,
                numerical_cols
            ),

            (
                'cat',
                categorical_transformer,
                categorical_cols
            )

        ]
    )

    return preprocessor


# =========================================================
# TRAIN TEST SPLIT
# =========================================================

def split_data(
    X,
    y,
    test_size=0.2,
    random_state=42
):

    return train_test_split(
        X,
        y,
        test_size=test_size,
        random_state=random_state
    )


# =========================================================
# SAVE PREPROCESSOR
# =========================================================

def save_preprocessor(
    preprocessor,
    path
):

    joblib.dump(preprocessor, path)

    print(f"Preprocessor saved at: {path}")


# =========================================================
# MAIN EXECUTION
# =========================================================

if __name__ == "__main__":

    DATASET_PATH = "../data/greengauge_dataset.csv"

    PREPROCESSOR_PATH = "../models/preprocessor.pkl"

    print("Loading dataset...")

    df = load_dataset(DATASET_PATH)

    print("Preparing features and targets...")

    X, y_reg, y_clf = prepare_features_targets(df)

    print("Identifying column types...")

    numerical_cols, categorical_cols = (
        identify_column_types(X)
    )

    print("Creating preprocessing pipeline...")

    preprocessor = create_preprocessor(
        numerical_cols,
        categorical_cols
    )

    print("Fitting preprocessor...")

    preprocessor.fit(X)

    print("Saving preprocessor...")

    save_preprocessor(
        preprocessor,
        PREPROCESSOR_PATH
    )

    print("Preprocessing pipeline ready!")