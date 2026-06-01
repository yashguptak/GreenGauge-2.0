import React, {
  useEffect,
  useState
} from 'react';

import {
  fetchPredictionHistory
} from "../services/historyService";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';



const Analytics = () => {
    const [chartData, setChartData] =
  useState([]);

const [breakdownData,
  setBreakdownData] =
    useState([]);
    useEffect(() => {

  const loadHistory = async () => {

    const history =
      await fetchPredictionHistory();

    // TREND DATA

    const formatted =
      history.map((item, index) => ({

        name: `P${index + 1}`,

        emissions:
          item.carbon_score ||
          item.predicted_carbon_kg_per_month ||
          0
      }));

    setChartData(formatted);

    // BREAKDOWN ESTIMATION

    if (history.length > 0) {

      const latest =
        history[0];

      const carbon =
        latest.carbon_score ||
        latest.predicted_carbon_kg_per_month ||
        0;

      setBreakdownData([

        {
          name: "Energy",

          value:
            Math.round(carbon * 0.35)
        },

        {
          name: "Transport",

          value:
            Math.round(carbon * 0.30)
        },

        {
          name: "Waste",

          value:
            Math.round(carbon * 0.20)
        },

        {
          name: "Other",

          value:
            Math.round(carbon * 0.15)
        }
      ]);
    }
  };

  loadHistory();

}, []);
if (!chartData.length) {

  return (

    <p className="text-slate-400">

      No analytics data available

    </p>
  );
}
  return (
    <section id="dashboard" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Emissions <span className="text-emerald-400">Analytics</span></h2>
            <p className="text-slate-400 max-w-2xl">Deep dive into your carbon footprint trends and categorization.</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm font-medium border border-emerald-500/50">Monthly</button>
            <button className="px-4 py-2 rounded-lg bg-dark-800 text-slate-400 text-sm font-medium border border-white/5 hover:bg-white/5 transition-colors">Yearly</button>
          </div>
        </div>

        <div className="glass-card p-6">
          {/* Trend Chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Carbon Trend Analysis</h3>
            <div className="w-full min-h-[300px]">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0f12', borderColor: '#ffffff20', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Area type="monotone" dataKey="emissions" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorEmissions)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Breakdown Chart */}
          <div className="glass-card p-6 transition-all duration-300 hover:scale-[1.02]">
            <h3 className="text-lg font-semibold text-white mb-6">Emission Breakdown</h3>
            <div className="w-full min-h-[300px]">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={breakdownData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" horizontal={true} vertical={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#cbd5e1', fontSize: 12}} width={80} />
                  <Tooltip 
                    cursor={{fill: '#ffffff05'}}
                    contentStyle={{ backgroundColor: '#0a0f12', borderColor: '#ffffff20', borderRadius: '12px', color: '#fff' }}
                  />
                  <Bar dataKey="value" fill="#34d399" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;