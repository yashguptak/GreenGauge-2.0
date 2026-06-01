import React from 'react';

import {
  AlertTriangle,
  TrendingDown,
  Target,
  CloudRain
} from 'lucide-react';

import {
  useContext
} from "react";

import {
  PredictionContext
} from "../context/PredictionContext";

const PredictionDashboard = () => {

  const {
    predictionResult
  } = useContext(
    PredictionContext
  );

  // =========================================
  // DYNAMIC VALUES
  // =========================================

  const sustainabilityScore =
    predictionResult

      ? Math.min(
          Math.round(
            100 -
            predictionResult
              .predicted_carbon_kg_per_month / 10
          ),
          100
        )

      : 0;

  const transportEmission =
    predictionResult

      ? (
          predictionResult
            .predicted_carbon_kg_per_month /100 *0.35
        ).toFixed(1)

      : 0;

  const energyEmission =
    predictionResult

      ? (
          predictionResult
            .predicted_carbon_kg_per_month /100 * 0.25
        ).toFixed(1)

      : 0;

  return (

    <section
      id="predict"
      className="py-20 relative z-10"
    >

      <div className="container mx-auto px-6">

        <div className="mb-12">

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">

            Carbon Prediction
            <span className="text-emerald-400">
              {" "}Dashboard
            </span>

          </h2>

          <p className="text-slate-400 max-w-2xl">

            AI-driven forecasts based on your current consumption patterns and market trends.

          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* MAIN SCORE CARD */}

          <div className="lg:col-span-1">

            <div className="glass-card p-8 h-full flex flex-col justify-between relative overflow-hidden">

              <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-6">

                  <Target className="w-3.5 h-3.5" />

                  Sustainability Score

                </div>

                <div className="flex items-end gap-2 mb-2">

                  <span className="text-6xl font-bold text-white tracking-tighter">

                    {sustainabilityScore}

                  </span>

                  <span className="text-xl text-slate-400 mb-2">

                    / 100

                  </span>

                </div>

                <p className="text-slate-400 text-sm">

                  {
                    predictionResult

                      ? `${predictionResult.emission_category} Emission User`

                      : "Waiting for analysis"
                  }

                </p>

              </div>

              <div className="mt-8">

                <div className="flex justify-between text-sm mb-2">

                  <span className="text-white font-medium">

                    Monthly Goal

                  </span>

                  <span className="text-emerald-400">

                    On Track

                  </span>

                </div>

                <div className="w-full h-2 bg-dark-800 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full relative"
                    style={{

                      width:
                        `${sustainabilityScore}%`
                    }}
                  >

                    <div className="absolute inset-0 bg-white/20 animate-pulse-slow"></div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* DETAILED STATS */}

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* TRANSPORT */}

            <div className="glass-card p-6">

              <div className="flex justify-between items-start mb-4">

                <div className="p-3 rounded-xl bg-red-500/10 text-red-400">

                  <AlertTriangle className="w-6 h-6" />

                </div>

                <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">

                  High Impact

                </span>

              </div>

              <h3 className="text-xl font-bold text-white mb-1">

                {transportEmission}Kg

              </h3>

              <p className="text-slate-400 text-sm mb-4">

                Transport Emissions

              </p>

              <div className="flex items-center text-sm">

                <TrendingDown className="w-4 h-4 text-emerald-400 mr-1" />

                <span className="text-emerald-400 font-medium">

                  12%

                </span>

                <span className="text-slate-500 ml-1">

                  vs last month

                </span>

              </div>

            </div>

            {/* ENERGY */}

            <div className="glass-card p-6">

              <div className="flex justify-between items-start mb-4">

                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">

                  <CloudRain className="w-6 h-6" />

                </div>

                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">

                  Optimized

                </span>

              </div>

              <h3 className="text-xl font-bold text-white mb-1">

                {energyEmission}Kg

              </h3>

              <p className="text-slate-400 text-sm mb-4">

                Energy Consumption

              </p>

              <div className="flex items-center text-sm">

                <TrendingDown className="w-4 h-4 text-emerald-400 mr-1" />

                <span className="text-emerald-400 font-medium">

                  5%

                </span>

                <span className="text-slate-500 ml-1">

                  vs last month

                </span>

              </div>

            </div>

            {/* AI RECOMMENDATIONS */}

            <div className="glass-card p-6 sm:col-span-2 bg-gradient-to-br from-dark-800 to-dark-900 border border-emerald-500/20">

              <h3 className="text-lg font-bold text-white mb-4">

                AI Recommendations

              </h3>

              <ul className="space-y-3">

                {
                  predictionResult?.recommendations?.map(
                    (item, index) => (

                      <li
                        key={index}
                        className="flex items-start gap-3"
                      >

                        <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></div>

                        <div>

                          <p className="text-slate-200 text-sm">

                            {item}

                          </p>

                        </div>

                      </li>
                    )
                  )
                }

              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default PredictionDashboard;