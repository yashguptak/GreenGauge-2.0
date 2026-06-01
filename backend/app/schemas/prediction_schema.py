from pydantic import BaseModel


class PredictionRequest(BaseModel):
    user_id: str
    age: int

    gender: str

    household_size: int

    city_tier: str

    occupation_type: str

    weekly_travel_km: float

    primary_transport: str

    fuel_type: str

    vehicle_mileage: float

    public_transport_usage: int

    flights_per_year: int

    monthly_electricity_kwh: float

    ac_usage_hours_per_day: float

    renewable_energy_usage: str

    appliance_count: int

    smart_devices_usage: str

    diet_type: str

    meat_meals_per_week: int

    dairy_consumption_level: str

    food_waste_level: str

    local_food_preference: str

    daily_water_usage_liters: float

    waste_generated_kg_per_week: float

    recycling_habit: str

    plastic_usage_level: str

    online_shopping_frequency: str

    monthly_clothing_spend: float

    electronic_purchase_frequency: int

    sustainable_product_usage: str

    tree_plantation_frequency: int

    sustainability_event_participation: int

    eco_awareness_score: int


class PredictionResponse(BaseModel):

    predicted_carbon_kg_per_month: float

    emission_category: str

    recommendations: list[str]