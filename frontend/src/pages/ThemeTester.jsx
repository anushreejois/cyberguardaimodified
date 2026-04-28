/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Activity, Globe, Zap, Search, Lock, Terminal } from 'lucide-react';

const themes = {
  enterprise: {
    name: "Enterprise Stealth",
    bg: "#050a14", // Deep Navy
    card: "#0a1428", // Solid Navy
    border: "#1e293b",
    accent: "#10b981", // Emerald
    secondary: "#3b82f6", // Electric Blue
    danger: "#f43f5e", // Rose
    text: "#f8fafc"
  },
  industrial: {
    name: "Industrial Command",
    bg: "#000000", // Pitch Black
    card: "#0f0f0f", // Carbon
    border: "#262626",
    accent: "#f59e0b", // Amber
    secondary: "#06b6d4", // Cyan
    danger: "#e11d48", // Crimson
    text: "#ffffff"
  },
 // Inside ThemeTester.jsx -> themes object
arcticForest: {
  name: "Arctic Forest",
  bg: "#020d0a",
  card: "#051a14",
  border: "#0f2922",
  accent: "#4ade80", 
  secondary: "#2dd4bf", 
  danger: "#ff003c", // Updated to the brighter Crimson
  text: "#f0fdf4"
}
};

const ThemeTester = () => {
  const [currentTheme, setCurrentTheme] = useState(themes.enterprise);

  const style = {
    backgroundColor: currentTheme.bg,
    color: currentTheme.text,
    minHeight: '100-screen',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={style} className="p-8 font-sans">
      {/* 🧭 Theme Switcher */}
      <div className="max-w-6xl mx-auto mb-12">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
          <Terminal className="w-8 h-8" /> Theme Intelligence Lab
        </h1>
        <div className="flex gap-4 p-2 bg-white/5 rounded-xl border border-white/10 w-fit">
          {Object.values(themes).map((t) => (
            <button
              key={t.name}
              onClick={() => setCurrentTheme(t)}
              className={`px-6 py-2 rounded-lg font-bold transition-all ${
                currentTheme.name === t.name 
                ? 'bg-white text-black shadow-xl' 
                : 'hover:bg-white/10 text-white/60'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 1. Buttons & Actions */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold opacity-50 uppercase tracking-widest text-sm">Action Controls</h2>
          <div 
            style={{ backgroundColor: currentTheme.card, borderColor: currentTheme.border }}
            className="p-8 rounded-2xl border shadow-2xl space-y-4"
          >
            <button style={{ backgroundColor: currentTheme.secondary }} className="w-full py-3 rounded-lg font-bold text-black flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" /> Primary Action (Blue/Cyan)
            </button>
            <button style={{ border: `2px solid ${currentTheme.accent}`, color: currentTheme.accent }} className="w-full py-3 rounded-lg font-bold bg-transparent">
              Outline Secondary
            </button>
            <div className="flex gap-4">
              <button style={{ backgroundColor: currentTheme.accent }} className="flex-1 py-2 rounded-lg font-bold text-black text-sm">
                Success
              </button>
              <button style={{ backgroundColor: currentTheme.danger }} className="flex-1 py-2 rounded-lg font-bold text-white text-sm">
                Danger
              </button>
            </div>
          </div>
        </section>

        {/* 2. Status Monitoring */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold opacity-50 uppercase tracking-widest text-sm">Live Monitoring</h2>
          <div 
            style={{ backgroundColor: currentTheme.card, borderColor: currentTheme.border }}
            className="p-8 rounded-2xl border shadow-2xl grid grid-cols-2 gap-4"
          >
            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/5">
              <CheckCircle style={{ color: currentTheme.accent }} className="mx-auto mb-2" />
              <p className="text-2xl font-mono font-bold">99.9%</p>
              <p className="text-xs opacity-60">System Health</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/5">
              <AlertTriangle style={{ color: currentTheme.danger }} className="mx-auto mb-2" />
              <p className="text-2xl font-mono font-bold">12</p>
              <p className="text-xs opacity-60">Threats Blocked</p>
            </div>
          </div>
        </section>

        {/* 3. Data Intel Table */}
        <section className="md:col-span-2 space-y-6">
          <h2 className="text-xl font-bold opacity-50 uppercase tracking-widest text-sm">Intelligence Feed</h2>
          <div 
            style={{ backgroundColor: currentTheme.card, borderColor: currentTheme.border }}
            className="rounded-2xl border overflow-hidden shadow-2xl"
          >
            <table className="w-full text-left border-collapse">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="p-4 text-xs font-bold uppercase opacity-40">Source IP</th>
                  <th className="p-4 text-xs font-bold uppercase opacity-40">Classification</th>
                  <th className="p-4 text-xs font-bold uppercase opacity-40">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { ip: '192.168.1.45', type: 'SQL Injection', risk: 'HIGH' },
                  { ip: '10.0.0.122', type: 'Port Scan', risk: 'LOW' }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-mono text-sm">{row.ip}</td>
                    <td className="p-4 text-sm font-medium">{row.type}</td>
                    <td className="p-4">
                      <span 
                        style={{ 
                          backgroundColor: row.risk === 'HIGH' ? `${currentTheme.danger}20` : `${currentTheme.accent}20`,
                          color: row.risk === 'HIGH' ? currentTheme.danger : currentTheme.accent,
                          border: `1px solid ${row.risk === 'HIGH' ? currentTheme.danger : currentTheme.accent}40`
                        }}
                        className="px-2 py-1 rounded text-[10px] font-bold"
                      >
                        {row.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ThemeTester;