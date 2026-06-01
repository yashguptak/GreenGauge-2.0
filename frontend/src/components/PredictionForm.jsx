import { useState, useContext } from "react";

import { predictCarbon }
from "../services/predictionService";
import toast
from "react-hot-toast";
import {
  PredictionContext
} from "../context/PredictionContext";

import { auth }
from "../firebase/firebase";

const PredictionForm = () => {

  const [loading,
    setLoading] =
      useState(false);

  const {

    predictionResult,

    setPredictionResult

  } = useContext(
    PredictionContext
  );

  const [formData,
    setFormData] =
      useState({

        age: 25,

        gender: "Male",

        household_size: 3,

        city_tier: "Tier-1",

        occupation_type: "Professional",

        weekly_travel_km: 120,

        primary_transport: "Car",

        fuel_type: "Petrol",

        vehicle_mileage: 18,

        public_transport_usage: 1,

        flights_per_year: 2,

        monthly_electricity_kwh: 320,

        ac_usage_hours_per_day: 6,

        renewable_energy_usage: "No",

        appliance_count: 12,

        smart_devices_usage: "Yes",

        diet_type: "Non-Vegetarian",

        meat_meals_per_week: 6,

        dairy_consumption_level: "Medium",

        food_waste_level: "Medium",

        local_food_preference: "No",

        daily_water_usage_liters: 220,

        waste_generated_kg_per_week: 8,

        recycling_habit: "Yes",

        plastic_usage_level: "High",

        online_shopping_frequency: "Medium",

        monthly_clothing_spend: 7000,

        electronic_purchase_frequency: 2,

        sustainable_product_usage: "No",

        tree_plantation_frequency: 1,

        sustainability_event_participation: 1,

        eco_awareness_score: 6
      });

  // =========================================

  const handleSubmit =
    async () => {

      try {

        setLoading(true);

        const currentUser =
          auth.currentUser;

        const response =
          await predictCarbon({

            ...formData,

            user_id:
              currentUser?.email || "guest"
          });

        setPredictionResult(
          response
        );
        toast.success(
          "Prediction complete!"
      );

      } catch (error) {

        console.error(error);

        toast.error(
          "Prediction failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#02140d] via-[#041d14] to-[#05291d] p-8">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">

          <h1 className="text-6xl font-extrabold text-green-700">

            GreenGauge

          </h1>

          <p className="text-gray-600 mt-4 text-xl">

            AI-Powered Carbon Footprint Intelligence

          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* FORM */}

          <div className="bg-white rounded-3xl shadow-2xl p-8">

            <h2 className="text-3xl font-bold mb-6 text-gray-800">

              Sustainability Assessment

            </h2>

            <div className="space-y-4">

              <input
                type="number"
                placeholder="Weekly Travel KM"
                value={formData.weekly_travel_km}
                onChange={(e) =>
                  setFormData({

                    ...formData,

                    weekly_travel_km:
                      e.target.value
                  })
                }
                className="w-full p-4 border rounded-xl text-black"
              />

              <input
                type="number"
                placeholder="Monthly Electricity Usage"
                value={formData.monthly_electricity_kwh}
                onChange={(e) =>
                  setFormData({

                    ...formData,

                    monthly_electricity_kwh:
                      e.target.value
                  })
                }
                className="w-full p-4 border rounded-xl text-black"
              />

              <input
                type="number"
                placeholder="Monthly Clothing Spend"
                value={formData.monthly_clothing_spend}
                onChange={(e) =>
                  setFormData({

                    ...formData,

                    monthly_clothing_spend:
                      e.target.value
                  })
                }
                className="w-full p-4 border rounded-xl text-black"
              />

              <button
                onClick={handleSubmit}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-bold transition-all"
              >

                {
                  loading

                    ? "Analyzing..."

                    : "Predict Carbon Footprint"
                }

              </button>

            </div>

          </div>

          {/* RESULT */}


<div className="bg-[#071b11] border border-emerald-500/20 rounded-3xl shadow-2xl p-8">

  <h2 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-emerald-300 to-green-500 bg-clip-text text-transparent">

    AI Sustainability Insights

  </h2>

  {

    predictionResult ? (

      <div>

        {/* SCORE CARD */}

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl mb-8">

          <p className="text-slate-400 text-lg">

            Predicted Carbon Footprint

          </p>

          <h3 className="text-6xl font-black text-emerald-400 mt-4">

            {
              predictionResult
                .predicted_carbon_kg_per_month
            }

          </h3>

          <p className="mt-3 text-slate-300 text-lg">

            kg CO₂ / month

          </p>

          {/* EMISSION STATUS */}

          <div className="mt-6 inline-flex items-center gap-4 bg-red-500/10 border border-red-500/20 px-6 py-4 rounded-2xl">

            <div className="text-3xl">

              ⚠️

            </div>

            <div>

              <p className="text-red-400 font-bold text-xl">

                {
                  predictionResult
                    .emission_category
                } Emission

              </p>

              <p className="text-slate-400 text-sm">

                Your emissions are above average

              </p>

            </div>

          </div>

        </div>

        {/* RECOMMENDATIONS */}

        <div>

          <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">

            ✨ AI Recommendations

          </h3>

          <div className="space-y-5">

            {
              predictionResult
                .recommendations
                ?.map(
                  (item, index) => (

                    <div
                      key={index}

                      className="bg-white/5 hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-400/30 p-5 rounded-2xl transition-all duration-300 flex items-start gap-4"
                    >

                      <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-2xl">

                        🌱

                      </div>

                      <div>

                        <p className="text-white text-lg leading-relaxed font-medium">

                          {item}

                        </p>

                      </div>

                    </div>
                  )
                )
            }

          </div>

        </div>

      </div>

    ) : (

      <div className="flex items-center justify-center h-80 text-slate-500 text-xl">

        Run prediction to view AI insights

      </div>
    )
  }

</div>

        </div>

      </div>

    </div>
  );
};

export default PredictionForm;