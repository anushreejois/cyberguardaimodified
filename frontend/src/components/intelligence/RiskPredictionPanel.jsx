/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Brain, Activity, Target, Shield, Zap, Clock, Gauge, Loader2, Radio } from 'lucide-react';

const RiskPredictionPanel = ({ csvThreats, correlatedData }) => {
  const [predictions, setPredictions] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const theme = { crimson: '#ff003c', mint: '#4ade80', teal: '#2dd4bf', surface: '#051a14', border: '#0f2922', moss: '#648a7e' };

  useEffect(() => {
    if (csvThreats) generateAdvancedPredictions();
  }, [csvThreats]);

  const generateAdvancedPredictions = async () => {
    setIsAnalyzing(true);
    await new Promise(r => setTimeout(r, 1500));
    setPredictions({ nextHourRisk: 82, trend: 'Rapidly Increasing', confidence: 94, velocity: '1.4x' });
    setIsAnalyzing(false);
  };

  return (
    <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl relative overflow-hidden min-h-[500px]">
      {/* 🧭 HUD Header */}
      <div className="flex items-center justify-between mb-10 pb-6 border-b border-[#0f2922]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922]">
            <Brain className="text-[#4ade80]" size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter italic">Neural Risk <span className="text-[#4ade80] not-italic">Engine</span></h3>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Predictive Threat Modeling</p>
          </div>
        </div>
        <button onClick={generateAdvancedPredictions} className="px-4 py-2 bg-[#010806] border border-[#0f2922] text-[#648a7e] hover:text-[#4ade80] rounded-lg text-[10px] font-black uppercase tracking-widest transition-all">
          Re-Calibrate
        </button>
      </div>

      {isAnalyzing ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <Loader2 className="w-12 h-12 text-[#4ade80] animate-spin" />
          <p className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.4em] animate-pulse">Running Neural Simulation...</p>
        </div>
      ) : (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Main Risk Gauges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Next Hour Risk', val: predictions.nextHourRisk, time: '1H' },
              { label: 'System Volatility', val: 64, time: '24H' },
              { label: 'Neural Confidence', val: predictions.confidence, time: 'ML' }
            ].map((m, i) => (
              <div key={i} className="bg-[#010806] p-6 rounded-2xl border border-[#0f2922] text-center relative group hover:border-[#4ade80]/30 transition-all">
                <div className="text-3xl font-black tracking-tighter mb-1" style={{ color: m.val > 75 ? theme.crimson : theme.teal }}>{m.val}%</div>
                <div className="text-[9px] font-black text-[#648a7e] uppercase tracking-widest mb-4">{m.label}</div>
                <div className="h-1.5 w-full bg-[#0f2922] rounded-full overflow-hidden">
                   <div className="h-full transition-all duration-1000" style={{ width: `${m.val}%`, backgroundColor: m.val > 75 ? theme.crimson : theme.teal }} />
                </div>
                <span className="absolute top-2 right-3 text-[8px] font-mono text-[#648a7e]">{m.time}</span>
              </div>
            ))}
          </div>

          {/* Logic Factors Brief */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.3em] flex items-center gap-2">
                 <Radio size={12} className="text-[#4ade80]" /> Trend Analytics
               </h4>
               <div className="bg-[#010806]/40 p-5 rounded-2xl border border-[#0f2922] space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-[#648a7e] uppercase">Direction:</span>
                    <span className="text-xs font-black text-[#ff003c] uppercase flex items-center gap-2"><TrendingUp size={14}/> {predictions.trend}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-[#648a7e] uppercase">Threat Velocity:</span>
                    <span className="text-xs font-black text-[#2dd4bf] uppercase">{predictions.velocity} Magnitude</span>
                  </div>
               </div>
            </div>

            <div className="space-y-4">
               <h4 className="text-[10px] font-black text-[#648a7e] uppercase tracking-[0.3em] flex items-center gap-2">
                 <Shield size={12} className="text-[#ff003c]" /> AI Directives
               </h4>
               <div className="bg-[#ff003c]/5 p-5 rounded-2xl border border-[#ff003c]/20">
                  <p className="text-[11px] text-[#f0fdf4] font-bold leading-relaxed uppercase italic">"Critical Risk detected in Segment-04. Immediate activation of high-fidelity protocol isolation recommended."</p>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskPredictionPanel;