/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { 
  Database, BarChart3, Shield, AlertTriangle, Eye, Zap, 
  Globe, Activity, Loader2, Terminal, Radio, ShieldCheck, 
  ChevronRight, Cpu, HardDrive, Filter 
} from 'lucide-react';

const CSVAnalytics = () => {
  const [csvData, setCsvData] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeDataset, setActiveDataset] = useState('threats');
  const [, setError] = useState('');

  // Arctic Forest Theme Palette
  const theme = {
    mint: '#4ade80',    // Success / Primary Data
    teal: '#2dd4bf',    // Selection / Active
    crimson: '#ff003c', // Danger / High Risk
    forest: '#020d0a',  // Base Background
    surface: '#051a14', // Card Background
    border: '#0f2922',  // HUD Grid lines
    moss: '#648a7e'     // Muted Technical Text
  };

  const datasets = {
    threats: {
      name: 'Neural Threat Feed',
      file: '/assets/data/datasets/threat data set/Cyber-Threat-Intelligence-Custom-Data_new_processed.csv',
      color: theme.teal,
      icon: AlertTriangle,
      desc: 'Global signal correlation and attack vector matrix'
    },
    advanced: {
      name: 'APT Intel Ledger',
      file: '/assets/data/datasets/threat data set/advanced_cybersecurity_data.csv',
      color: theme.mint,
      icon: Shield,
      desc: 'Persistent adversary heuristics and lateral metrics'
    },
    breaches: {
      name: 'Data Breach Archive',
      file: '/assets/data/datasets/threat data set/Data_Breach_Notifications_Affecting_Washington_Residents__Personal_Information_Breakdown.csv',
      color: theme.crimson,
      icon: Database,
      desc: 'Exfiltration audit trails and PII breakdown'
    }
  };

  useEffect(() => {
    const loadCSVData = async () => {
      setLoading(true);
      const loadedData = {};
      try {
        for (const [key, dataset] of Object.entries(datasets)) {
          try {
            const response = await fetch(dataset.file);
            const csvText = await response.text();

            Papa.parse(csvText, {
              header: true,
              complete: (results) => {
                loadedData[key] = {
                  ...dataset,
                  data: results.data.slice(0, 100),
                  totalRows: results.data.length,
                  columns: results.meta.fields || []
                };
              }
            });
          } catch (error) {
            console.error(`Link Failure ${dataset.name}:`, error);
          }
        }
        setCsvData(loadedData);
      } catch (error) {
        setError('Global Data Sync Failure');
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    };
    loadCSVData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020d0a] flex items-center justify-center p-6">
        <div className="text-center space-y-6">
          <div className="relative">
            <Loader2 className="w-16 h-16 text-[#4ade80] animate-spin mx-auto" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Database size={20} className="text-[#2dd4bf] animate-pulse" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-black text-[#f0fdf4] uppercase tracking-[0.3em]">Processing Neural Data</h3>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-[0.4em]">Calibrating Cybersecurity Matrix...</p>
          </div>
        </div>
      </div>
    );
  }

  const currentDataset = csvData[activeDataset];

  return (
    <div className="min-h-screen bg-[#020d0a] text-[#f0fdf4] p-8 selection:bg-[#4ade80] selection:text-[#020d0a]">
      <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-1000">
        
        {/* 🧭 HUD Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0f2922] pb-10">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-[#051a14] rounded-xl border border-[#0f2922] shadow-inner">
                <BarChart3 className="text-[#2dd4bf]" size={32} />
              </div>
              <div>
                <h1 className="text-4xl font-black uppercase tracking-tighter italic">Intelligence <span className="text-[#4ade80] not-italic">Analytics</span></h1>
                <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-[0.4em] mt-1">Real-time analysis of multi-vector datasets</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-[#010806] px-5 py-3 rounded-xl border border-[#0f2922]">
            <Radio className="text-[#4ade80] animate-pulse" size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#648a7e]">Node: <span className="text-[#f0fdf4]">Data Processor Active</span></span>
          </div>
        </div>

        {/* 🗂️ Dataset Switcher HUD */}
        <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar">
          {Object.entries(datasets).map(([key, dataset]) => {
            const data = csvData[key];
            const isActive = activeDataset === key;
            const Icon = dataset.icon;
            
            return (
              <button
                key={key}
                onClick={() => setActiveDataset(key)}
                className={`flex-shrink-0 p-6 rounded-2xl border-2 transition-all duration-500 min-w-[260px] text-left group relative overflow-hidden ${
                  isActive 
                    ? 'bg-[#051a14] border-[#2dd4bf] shadow-[0_0_30px_rgba(45,212,191,0.1)]' 
                    : 'bg-[#010806] border-[#0f2922] hover:border-[#648a7e]/50'
                }`}
              >
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <div className={`p-3 rounded-xl ${isActive ? 'bg-[#2dd4bf] text-[#020d0a]' : 'bg-[#051a14] text-[#648a7e] border border-[#0f2922]'}`}>
                    <Icon size={20} />
                  </div>
                  <div className={`text-2xl font-black tracking-tighter ${isActive ? 'text-[#f0fdf4]' : 'text-[#648a7e]'}`}>
                    {data?.totalRows ? (data.totalRows / 1000).toFixed(1) + 'K' : '0'}
                  </div>
                </div>
                <div className="relative z-10">
                  <h4 className={`text-xs font-black uppercase tracking-widest ${isActive ? 'text-[#2dd4bf]' : 'text-[#f0fdf4]'}`}>{dataset.name}</h4>
                  <p className="text-[9px] font-bold text-[#648a7e] uppercase mt-2 leading-relaxed">{dataset.desc}</p>
                </div>
                {/* Background ID decor */}
                <div className="absolute -bottom-4 -right-4 opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity">
                  <Icon size={100} />
                </div>
              </button>
            );
          })}
        </div>

        {/* 📊 Central Analysis Grid */}
        {currentDataset && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* --- Data Preview Matrix --- */}
            <div className="lg:col-span-2 space-y-6">
              <div className="nordic-card bg-[#051a14] border border-[#0f2922] overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-[#0f2922] bg-[#010806]/60 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Database size={18} className="text-[#2dd4bf]" />
                    <h3 className="text-xs font-black text-[#f0fdf4] uppercase tracking-widest">Protocol Preview</h3>
                  </div>
                  <div className="flex items-center space-x-2 text-[9px] font-black text-[#648a7e] uppercase bg-[#010806] px-3 py-1.5 rounded-lg border border-[#0f2922]">
                    <Eye size={12} className="text-[#4ade80]" />
                    <span>Visualizing TOP 10 Nodes</span>
                  </div>
                </div>

                <div className="overflow-x-auto p-4 bg-[#010806]/30">
                  <table className="w-full text-left border-separate border-spacing-y-1">
                    <thead>
                      <tr>
                        {currentDataset.columns.slice(0, 4).map((col, i) => (
                          <th key={i} className="px-5 py-4 text-[9px] font-black text-[#648a7e] uppercase tracking-[0.2em] border-b border-[#0f2922]">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0f2922]/20">
                      {currentDataset.data.slice(0, 10).map((row, i) => (
                        <tr key={i} className="group hover:bg-[#2dd4bf]/5 transition-colors">
                          {currentDataset.columns.slice(0, 4).map((col, ci) => (
                            <td key={ci} className="px-5 py-4 text-[11px] font-mono text-[#f0fdf4]/80 group-hover:text-[#4ade80] transition-colors">
                              <div className="max-w-[150px] truncate">{row[col] || 'NULL'}</div>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Functional Insights HUD */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Pattern Heuristics', desc: 'AI-driven analysis of threat repetition.', icon: Activity, color: theme.teal },
                  { title: 'Visual Matrix', desc: 'Interactive correlation of breach signals.', icon: BarChart3, color: theme.mint },
                  { title: 'Predictive Load', desc: 'Probability models for future vectors.', icon: Zap, color: theme.teal }
                ].map((insight, i) => (
                  <div key={i} className="nordic-card p-6 bg-[#051a14] border border-[#0f2922] group hover:border-[#4ade80]/30 transition-all">
                    <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922] w-fit mb-4 group-hover:border-[#2dd4bf]/40 transition-colors">
                      <insight.icon size={20} style={{ color: insight.color }} />
                    </div>
                    <h4 className="text-[10px] font-black text-[#f0fdf4] uppercase tracking-widest">{insight.title}</h4>
                    <p className="text-[9px] text-[#648a7e] font-bold uppercase mt-2 leading-relaxed">{insight.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* --- Technical Sidebar --- */}
            <div className="space-y-6">
              {/* Node Stats */}
              <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl">
                <div className="flex items-center gap-3 mb-8">
                  <Cpu size={18} className="text-[#4ade80]" />
                  <h4 className="text-xs font-black text-[#f0fdf4] uppercase tracking-widest">Dataset Diagnostics</h4>
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'Total Signal Count', val: currentDataset.totalRows?.toLocaleString(), icon: Radio },
                    { label: 'Attribute Density', val: currentDataset.columns?.length, icon: Filter },
                    { label: 'Live Buffer Size', val: currentDataset.data?.length, icon: HardDrive }
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-[#010806] rounded-xl border border-[#0f2922] group hover:border-[#2dd4bf]/30 transition-all">
                      <div className="flex items-center gap-3">
                        <stat.icon size={14} className="text-[#648a7e]" />
                        <span className="text-[9px] font-black text-[#648a7e] uppercase">{stat.label}</span>
                      </div>
                      <span className="text-sm font-black text-[#4ade80]">{stat.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column Registry Matrix */}
              <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <Terminal size={18} className="text-[#2dd4bf]" />
                  <h4 className="text-xs font-black text-[#f0fdf4] uppercase tracking-widest">Node Attributes</h4>
                </div>
                <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                  {currentDataset.columns?.map((col, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-[#010806]/60 rounded-lg border border-[#0f2922] hover:bg-[#051a14] transition-all">
                      <span className="text-[10px] font-mono text-[#648a7e] uppercase truncate max-w-[140px]">{col}</span>
                      <span className="text-[9px] font-black text-[#2dd4bf]">ID:{String(i + 1).padStart(2, '0')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default CSVAnalytics;