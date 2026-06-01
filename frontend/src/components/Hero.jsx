import React from 'react';
import { ArrowRight, Activity, Leaf, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section id="dashboard" className="min-h-screen bg-gradient-to-br from-[#07140f] via-[#0d1f18] to-[#10261d] text-white flex items-center justify-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-teal-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute w-[500px] h-[500px] bg-emerald-500/20 blur-[120px] rounded-full top-20 left-20"></div>

<div className="absolute w-[400px] h-[400px] bg-green-400/10 blur-[100px] rounded-full bottom-20 right-20"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30 text-emerald-400 text-sm font-medium mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow"></span>
            Green AI Intelligence Engine v2.0
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold hover:scale-[1.02] transition-all duration-700 text-white mb-6 leading-tight tracking-tight animate-slide-up" style={{ animationDelay: '0.2s' }}>
            AI-Powered <br className="text-6xl md:text-8xl font-black leading-tight text-white" />
            <span className="text-6xl md:text-8xl font-black leading-tight text-white">Carbon Footprint</span> Intelligence
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Leverage advanced machine learning to track, predict, and optimize your environmental impact. Build a sustainable future with real-time analytics.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button className="w-full sm:w-auto btn-primary flex items-center justify-center gap-2">
              Start Assessment <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-2xl text-white transition-all">
              View Dashboard
            </button>
          </div>
          
          {/* Stats quick view */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                <Activity className="text-emerald-400 w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">98%</div>
              <div className="text-sm text-slate-300">Prediction Accuracy</div>
            </div>
            
            <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center mb-4">
                <Leaf className="text-teal-400 w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">2.4k+</div>
              <div className="text-sm text-slate-300">Tons CO₂ Saved</div>
            </div>
            
            <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                <Zap className="text-blue-400 w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-sm text-slate-300">Real-time Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
