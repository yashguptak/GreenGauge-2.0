import random
from faker import Faker
import pandas as pd
import numpy as np
from datetime import datetime

fake = Faker()
random.seed(42)
np.random.seed(42)

NUM_RECORDS = 10000

# =========================================================
# PERSONA CONFIGURATION
# =========================================================

PERSONAS = {
    "eco_friendly": 0.20,
    "urban_average": 0.35,
    "high_consumption": 0.20,
    "student": 0.15,
    "family_household": 0.10
}

# =========================================================
# EMISSION FACTORS
# =========================================================

TRANSPORT_FACTORS = {
    "Car": 0.21,
    "Bike": 0.09,
    "Public Transport": 0.05,
    "EV": 0.03
}

DIET_FACTORS = {
    "Vegan": 20,
    "Vegetarian": 35,
    "Non-Vegetarian": 80
}

# =========================================================
# HELPER FUNCTIONS
# =========================================================


def select_persona():
    personas = list(PERSONAS.keys())
    weights = list(PERSONAS.values())
    return random.choices(personas, weights=weights, k=1)[0]


# =========================================================
# FEATURE GENERATION
# =========================================================


def generate_eco_friendly_user():
    return {
        "age": random.randint(20, 45),
        "gender": random.choice(["Male", "Female"]),
        "household_size": random.randint(1, 4),
        "city_tier": random.choice(["Tier-1", "Tier-2"]),
        "occupation_type": random.choice(["Professional", "Freelancer", "Student"]),
        "weekly_travel_km": random.randint(5, 60),
        "primary_transport": random.choice(["Public Transport", "EV"]),
        "fuel_type": random.choice(["Electric", "Hybrid"]),
        "vehicle_mileage": random.randint(25, 40),
        "public_transport_usage": random.randint(4, 7),
        "flights_per_year": random.randint(0, 2),
        "monthly_electricity_kwh": random.randint(50, 180),
        "ac_usage_hours_per_day": random.randint(0, 4),
        "renewable_energy_usage": "Yes",
        "appliance_count": random.randint(4, 10),
        "smart_devices_usage": random.choice(["Yes", "No"]),
        "diet_type": random.choice(["Vegan", "Vegetarian"]),
        "meat_meals_per_week": random.randint(0, 2),
        "dairy_consumption_level": random.choice(["Low", "Medium"]),
        "food_waste_level": "Low",
        "local_food_preference": "Yes",
        "daily_water_usage_liters": random.randint(70, 160),
        "waste_generated_kg_per_week": random.randint(1, 5),
        "recycling_habit": "Yes",
        "plastic_usage_level": random.choice(["Low", "Medium"]),
        "online_shopping_frequency": "Low",
        "monthly_clothing_spend": random.randint(500, 4000),
        "electronic_purchase_frequency": random.randint(0, 1),
        "sustainable_product_usage": "Yes",
        "tree_plantation_frequency": random.randint(2, 8),
        "sustainability_event_participation": random.randint(1, 5),
        "eco_awareness_score": random.randint(7, 10)
    }



def generate_urban_average_user():
    return {
        "age": random.randint(22, 55),
        "gender": random.choice(["Male", "Female"]),
        "household_size": random.randint(2, 5),
        "city_tier": random.choice(["Tier-1", "Tier-2"]),
        "occupation_type": random.choice(["Professional", "Employee", "Business"]),
        "weekly_travel_km": random.randint(50, 180),
        "primary_transport": random.choice(["Car", "Bike", "Public Transport"]),
        "fuel_type": random.choice(["Petrol", "Diesel", "Electric"]),
        "vehicle_mileage": random.randint(12, 25),
        "public_transport_usage": random.randint(1, 5),
        "flights_per_year": random.randint(0, 5),
        "monthly_electricity_kwh": random.randint(180, 350),
        "ac_usage_hours_per_day": random.randint(2, 8),
        "renewable_energy_usage": random.choice(["Yes", "No"]),
        "appliance_count": random.randint(8, 16),
        "smart_devices_usage": "Yes",
        "diet_type": random.choice(["Vegetarian", "Non-Vegetarian"]),
        "meat_meals_per_week": random.randint(2, 8),
        "dairy_consumption_level": random.choice(["Medium", "High"]),
        "food_waste_level": random.choice(["Low", "Medium"]),
        "local_food_preference": random.choice(["Yes", "No"]),
        "daily_water_usage_liters": random.randint(120, 250),
        "waste_generated_kg_per_week": random.randint(4, 10),
        "recycling_habit": random.choice(["Yes", "No"]),
        "plastic_usage_level": random.choice(["Medium", "High"]),
        "online_shopping_frequency": random.choice(["Medium", "High"]),
        "monthly_clothing_spend": random.randint(3000, 12000),
        "electronic_purchase_frequency": random.randint(1, 3),
        "sustainable_product_usage": random.choice(["Yes", "No"]),
        "tree_plantation_frequency": random.randint(0, 3),
        "sustainability_event_participation": random.randint(0, 2),
        "eco_awareness_score": random.randint(4, 8)
    }



def generate_high_consumption_user():
    return {
        "age": random.randint(28, 60),
        "gender": random.choice(["Male", "Female"]),
        "household_size": random.randint(2, 6),
        "city_tier": "Tier-1",
        "occupation_type": random.choice(["Business", "Executive", "Professional"]),
        "weekly_travel_km": random.randint(150, 600),
        "primary_transport": "Car",
        "fuel_type": random.choice(["Petrol", "Diesel"]),
        "vehicle_mileage": random.randint(8, 18),
        "public_transport_usage": random.randint(0, 1),
        "flights_per_year": random.randint(5, 20),
        "monthly_electricity_kwh": random.randint(400, 1200),
        "ac_usage_hours_per_day": random.randint(6, 18),
        "renewable_energy_usage": random.choice(["Yes", "No"]),
        "appliance_count": random.randint(15, 30),
        "smart_devices_usage": "Yes",
        "diet_type": "Non-Vegetarian",
        "meat_meals_per_week": random.randint(10, 21),
        "dairy_consumption_level": "High",
        "food_waste_level": random.choice(["Medium", "High"]),
        "local_food_preference": "No",
        "daily_water_usage_liters": random.randint(200, 450),
        "waste_generated_kg_per_week": random.randint(10, 30),
        "recycling_habit": random.choice(["Yes", "No"]),
        "plastic_usage_level": "High",
        "online_shopping_frequency": "High",
        "monthly_clothing_spend": random.randint(10000, 50000),
        "electronic_purchase_frequency": random.randint(3, 8),
        "sustainable_product_usage": random.choice(["Yes", "No"]),
        "tree_plantation_frequency": random.randint(0, 1),
        "sustainability_event_participation": random.randint(0, 1),
        "eco_awareness_score": random.randint(1, 5)
    }



def generate_student_user():
    return {
        "age": random.randint(18, 28),
        "gender": random.choice(["Male", "Female"]),
        "household_size": random.randint(1, 3),
        "city_tier": random.choice(["Tier-1", "Tier-2", "Tier-3"]),
        "occupation_type": "Student",
        "weekly_travel_km": random.randint(10, 80),
        "primary_transport": random.choice(["Bike", "Public Transport"]),
        "fuel_type": random.choice(["Petrol", "Electric"]),
        "vehicle_mileage": random.randint(20, 40),
        "public_transport_usage": random.randint(3, 7),
        "flights_per_year": random.randint(0, 1),
        "monthly_electricity_kwh": random.randint(40, 150),
        "ac_usage_hours_per_day": random.randint(0, 4),
        "renewable_energy_usage": random.choice(["Yes", "No"]),
        "appliance_count": random.randint(3, 8),
        "smart_devices_usage": "Yes",
        "diet_type": random.choice(["Vegetarian", "Non-Vegetarian"]),
        "meat_meals_per_week": random.randint(1, 5),
        "dairy_consumption_level": random.choice(["Low", "Medium"]),
        "food_waste_level": random.choice(["Low", "Medium"]),
        "local_food_preference": random.choice(["Yes", "No"]),
        "daily_water_usage_liters": random.randint(80, 180),
        "waste_generated_kg_per_week": random.randint(2, 6),
        "recycling_habit": random.choice(["Yes", "No"]),
        "plastic_usage_level": random.choice(["Low", "Medium"]),
        "online_shopping_frequency": random.choice(["Low", "Medium"]),
        "monthly_clothing_spend": random.randint(500, 5000),
        "electronic_purchase_frequency": random.randint(0, 2),
        "sustainable_product_usage": random.choice(["Yes", "No"]),
        "tree_plantation_frequency": random.randint(0, 3),
        "sustainability_event_participation": random.randint(0, 3),
        "eco_awareness_score": random.randint(4, 8)
    }



def generate_family_household_user():
    return {
        "age": random.randint(30, 58),
        "gender": random.choice(["Male", "Female"]),
        "household_size": random.randint(3, 7),
        "city_tier": random.choice(["Tier-1", "Tier-2"]),
        "occupation_type": random.choice(["Professional", "Business", "Homemaker"]),
        "weekly_travel_km": random.randint(60, 250),
        "primary_transport": random.choice(["Car", "Bike"]),
        "fuel_type": random.choice(["Petrol", "Diesel"]),
        "vehicle_mileage": random.randint(10, 20),
        "public_transport_usage": random.randint(0, 3),
        "flights_per_year": random.randint(0, 5),
        "monthly_electricity_kwh": random.randint(250, 700),
        "ac_usage_hours_per_day": random.randint(3, 10),
        "renewable_energy_usage": random.choice(["Yes", "No"]),
        "appliance_count": random.randint(10, 22),
        "smart_devices_usage": "Yes",
        "diet_type": random.choice(["Vegetarian", "Non-Vegetarian"]),
        "meat_meals_per_week": random.randint(3, 10),
        "dairy_consumption_level": random.choice(["Medium", "High"]),
        "food_waste_level": random.choice(["Medium", "High"]),
        "local_food_preference": random.choice(["Yes", "No"]),
        "daily_water_usage_liters": random.randint(180, 350),
        "waste_generated_kg_per_week": random.randint(6, 18),
        "recycling_habit": random.choice(["Yes", "No"]),
        "plastic_usage_level": random.choice(["Medium", "High"]),
        "online_shopping_frequency": random.choice(["Medium", "High"]),
        "monthly_clothing_spend": random.randint(4000, 20000),
        "electronic_purchase_frequency": random.randint(1, 4),
        "sustainable_product_usage": random.choice(["Yes", "No"]),
        "tree_plantation_frequency": random.randint(0, 2),
        "sustainability_event_participation": random.randint(0, 2),
        "eco_awareness_score": random.randint(3, 7)
    }


# =========================================================
# EMISSION CALCULATION ENGINE
# =========================================================


def calculate_transport_emission(data):
    factor = TRANSPORT_FACTORS[data["primary_transport"]]
    base = data["weekly_travel_km"] * factor * 4
    flights = (data["flights_per_year"] * 25) / 12
    return base + flights



def calculate_electricity_emission(data):
    emission = data["monthly_electricity_kwh"] * 0.82

    if data["renewable_energy_usage"] == "Yes":
        emission *= 0.85

    return emission



def calculate_diet_emission(data):
    base = DIET_FACTORS[data["diet_type"]]
    meat = data["meat_meals_per_week"] * 2
    return base + meat



def calculate_shopping_emission(data):
    clothing = data["monthly_clothing_spend"] * 0.002
    electronics = data["electronic_purchase_frequency"] * 8
    return clothing + electronics



def calculate_waste_emission(data):
    return data["waste_generated_kg_per_week"] * 1.5


# =========================================================
# REDUCTION ENGINE
# =========================================================


def calculate_green_reduction(data, total_emission):
    reduction = 0

    if data["recycling_habit"] == "Yes":
        reduction += total_emission * 0.05

    if data["sustainable_product_usage"] == "Yes":
        reduction += total_emission * 0.03

    if data["sustainability_event_participation"] > 2:
        reduction += total_emission * 0.02

    return reduction


# =========================================================
# CATEGORY LABELING
# =========================================================


def assign_emission_category(carbon):
    if carbon < 150:
        return "Low"
    elif carbon < 350:
        return "Medium"
    return "High"


# =========================================================
# FEATURE ENGINEERING
# =========================================================


def engineer_features(df):
    df["transport_intensity"] = (
        df["weekly_travel_km"] / df["household_size"]
    )

    df["energy_per_person"] = (
        df["monthly_electricity_kwh"] / df["household_size"]
    )

    df["green_habit_score"] = (
        (df["recycling_habit"] == "Yes").astype(int) * 3 +
        (df["sustainable_product_usage"] == "Yes").astype(int) * 3 +
        df["sustainability_event_participation"] +
        df["tree_plantation_frequency"]
    )

    df["consumption_index"] = (
        df["monthly_clothing_spend"] / 1000 +
        df["electronic_purchase_frequency"] * 2
    )

    return df


# =========================================================
# MAIN DATASET GENERATOR
# =========================================================


def generate_user(persona):
    if persona == "eco_friendly":
        return generate_eco_friendly_user()

    elif persona == "urban_average":
        return generate_urban_average_user()

    elif persona == "high_consumption":
        return generate_high_consumption_user()

    elif persona == "student":
        return generate_student_user()

    elif persona == "family_household":
        return generate_family_household_user()


# =========================================================
# DATASET GENERATION LOOP
# =========================================================


def generate_dataset(num_records=10000):
    dataset = []

    for _ in range(num_records):

        persona = select_persona()

        user_data = generate_user(persona)

        # Emission Calculations
        transport_emission = calculate_transport_emission(user_data)
        electricity_emission = calculate_electricity_emission(user_data)
        diet_emission = calculate_diet_emission(user_data)
        shopping_emission = calculate_shopping_emission(user_data)
        waste_emission = calculate_waste_emission(user_data)

        total_before_reduction = (
            transport_emission +
            electricity_emission +
            diet_emission +
            shopping_emission +
            waste_emission
        )

        green_reduction = calculate_green_reduction(
            user_data,
            total_before_reduction
        )

        total_carbon = total_before_reduction - green_reduction

        # Add small noise for realism
        total_carbon += random.uniform(-10, 10)

        total_carbon = round(max(total_carbon, 20), 2)

        category = assign_emission_category(total_carbon)

        # Add metadata
        user_data["user_id"] = fake.uuid4()
        user_data["persona"] = persona
        user_data["timestamp"] = fake.date_between(
            start_date='-2y',
            end_date='today'
        )

        # Add emissions
        user_data["transport_emission"] = round(transport_emission, 2)
        user_data["electricity_emission"] = round(electricity_emission, 2)
        user_data["diet_emission"] = round(diet_emission, 2)
        user_data["shopping_emission"] = round(shopping_emission, 2)
        user_data["waste_emission"] = round(waste_emission, 2)
        user_data["green_reduction"] = round(green_reduction, 2)

        # Final Targets
        user_data["total_carbon_kg_per_month"] = total_carbon
        user_data["emission_category"] = category

        dataset.append(user_data)

    df = pd.DataFrame(dataset)

    # Feature Engineering
    df = engineer_features(df)

    return df


# =========================================================
# GENERATE DATASET
# =========================================================

if __name__ == "__main__":

    print("Generating GreenGauge Dataset...")

    df = generate_dataset(NUM_RECORDS)

    # Save CSV
    output_file = "greengauge_dataset.csv"
    df.to_csv(output_file, index=False)

    print("\nDataset Generated Successfully!")
    print(f"Saved as: {output_file}")

    print("\nDataset Shape:")
    print(df.shape)

    print("\nEmission Category Distribution:")
    print(df["emission_category"].value_counts())

    print("\nSample Data:")
    print(df.head())