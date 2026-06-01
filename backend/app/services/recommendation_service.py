def generate_recommendations(user_data):

    recommendations = []

    # =====================================================
    # TRANSPORT RECOMMENDATIONS
    # =====================================================

    if user_data["weekly_travel_km"] > 150:

        recommendations.append(
            "Consider reducing weekly travel distance or using remote work options."
        )

    if user_data["primary_transport"] == "Car":

        recommendations.append(
            "Use public transport, carpooling, or electric vehicles to reduce transport emissions."
        )

    if user_data["flights_per_year"] > 5:

        recommendations.append(
            "Frequent air travel significantly increases carbon emissions. Consider reducing flights where possible."
        )

    # =====================================================
    # ELECTRICITY RECOMMENDATIONS
    # =====================================================

    if user_data["monthly_electricity_kwh"] > 350:

        recommendations.append(
            "Your electricity usage is high. Try using energy-efficient appliances and reducing unnecessary power usage."
        )

    if user_data["ac_usage_hours_per_day"] > 8:

        recommendations.append(
            "Reduce air-conditioner usage hours to lower energy consumption."
        )

    if user_data["renewable_energy_usage"] == "No":

        recommendations.append(
            "Consider switching to renewable energy sources such as solar power."
        )

    # =====================================================
    # DIET RECOMMENDATIONS
    # =====================================================

    if user_data["diet_type"] == "Non-Vegetarian":

        recommendations.append(
            "Reducing meat consumption can significantly lower your carbon footprint."
        )

    if user_data["meat_meals_per_week"] > 7:

        recommendations.append(
            "Try introducing more plant-based meals into your weekly diet."
        )

    # =====================================================
    # WASTE & RECYCLING
    # =====================================================

    if user_data["recycling_habit"] == "No":

        recommendations.append(
            "Start recycling household waste to reduce environmental impact."
        )

    if user_data["plastic_usage_level"] == "High":

        recommendations.append(
            "Reduce single-use plastic consumption and use reusable alternatives."
        )

    if user_data["waste_generated_kg_per_week"] > 10:

        recommendations.append(
            "High waste generation detected. Practice waste segregation and composting."
        )

    # =====================================================
    # SHOPPING RECOMMENDATIONS
    # =====================================================

    if user_data["monthly_clothing_spend"] > 10000:

        recommendations.append(
            "Consider reducing fast-fashion purchases and choosing sustainable clothing brands."
        )

    if user_data["online_shopping_frequency"] == "High":

        recommendations.append(
            "Frequent online shopping contributes to packaging and delivery emissions."
        )

    # =====================================================
    # GREEN HABITS
    # =====================================================

    if user_data["tree_plantation_frequency"] < 1:

        recommendations.append(
            "Participating in tree plantation activities can positively impact the environment."
        )

    if user_data["sustainability_event_participation"] < 1:

        recommendations.append(
            "Join sustainability events and environmental awareness programs."
        )

    if user_data["eco_awareness_score"] < 5:

        recommendations.append(
            "Increasing awareness about sustainable practices can help reduce your carbon footprint."
        )

    # =====================================================
    # DEFAULT MESSAGE
    # =====================================================

    if len(recommendations) == 0:

        recommendations.append(
            "Great job! Your sustainability habits are environmentally friendly."
        )

    return recommendations