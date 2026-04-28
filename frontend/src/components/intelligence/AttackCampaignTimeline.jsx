/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  Clock, Target, AlertTriangle, Activity, Zap, Eye, Shield, 
  TrendingUp, Play, Pause, SkipBack, SkipForward, Radio, Terminal
} from 'lucide-react';

const AttackCampaignTimeline = ({ csvThreats, correlatedData }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [timelineView, setTimelineView] = useState('hourly');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  const theme = {
    crimson: '#ff003c',
    mint: '#4ade80',
    teal: '#2dd4bf',
    forest: '#020d0a',
    surface: '#051a14',
    border: '#0f2922',
    moss: '#648a7e'
  };

  useEffect(() => {
    if (correlatedData?.attackCampaigns) {
      const enrichedCampaigns = enrichCampaignData(correlatedData.attackCampaigns);
      setCampaigns(enrichedCampaigns);
      if (enrichedCampaigns.length > 0 && !selectedCampaign) setSelectedCampaign(enrichedCampaigns[0]);
    }
  }, [correlatedData]);

  useEffect(() => {
    if (!isPlaying || campaigns.length === 0) return;
    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const maxTime = getMaxTimelineTime();
        return prev >= maxTime ? 0 : prev + (playbackSpeed * 60000);
      });
    }, 500);
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, campaigns]);

  const enrichCampaignData = (raw) => raw.map((c, i) => ({
    ...c,
    id: c.id || `campaign-${i}`,
    timeline: generateCampaignTimeline(c),
    progression: calculateCampaignProgression(c),
    impact: calculateCampaignImpact(c),
    status: determineCampaignStatus(c),
    color: c.maxSeverity === 'Critical' ? theme.crimson : theme.teal
  }));

  // Logic: generateCampaignTimeline, calculateCampaignProgression, calculateCampaignImpact, determineCampaignStatus preserved...
  const generateCampaignTimeline = (campaign) => {
    const start = new Date(campaign.startTime);
    const events = [
      { time: start, type: 'detection', title: 'NODE IDENTIFIED', desc: `${campaign.dominantType} detected`, sev: 'info', icon: Target },
      { time: new Date(start.getTime() + 45 * 60000), type: 'peak', title: 'PEAK INTENSITY', desc: `${campaign.threatCount} vectors`, sev: 'critical', icon: Activity },
      { time: new Date(), type: 'current', title: 'UPLINK STATUS', desc: 'Active Monitoring', sev: 'info', icon: Radio }
    ];
    return events.sort((a, b) => a.time - b.time);
  };

  const calculateCampaignProgression = (c) => Math.min(100, ((new Date() - new Date(c.startTime)) / (2 * 3600000)) * 100);
  const calculateCampaignImpact = (c) => Math.min(100, (c.threatCount * 5) + (c.uniqueSources * 10));
  const determineCampaignStatus = (c) => 'ACTIVE';
  const getMaxTimelineTime = () => campaigns.length > 0 ? Math.max(...campaigns.flatMap(c => c.timeline).map(e => e.time.getTime())) : 0;

  return (
    <div className="nordic-card p-8 bg-[#051a14] border border-[#0f2922] shadow-2xl space-y-8 animate-in fade-in duration-700">
      {/* HUD Header */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6 border-b border-[#0f2922] pb-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#010806] rounded-xl border border-[#0f2922]">
            <Clock className="text-[#ff003c]" size={20} />
          </div>
          <div>
            <h3 className="text-xl font-black text-[#f0fdf4] uppercase tracking-tighter italic">Attack Campaign <span className="text-[#ff003c] not-italic">Timeline</span></h3>
            <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest mt-1">Temporal Signal Forensics</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-[#010806] rounded-lg border border-[#0f2922] p-1">
            <button onClick={() => setCurrentTime(0)} className="p-2 text-[#648a7e] hover:text-[#2dd4bf]"><SkipBack size={14}/></button>
            <button onClick={() => setIsPlaying(!isPlaying)} className={`p-2 rounded-md ${isPlaying ? 'bg-[#ff003c]/20 text-[#ff003c]' : 'bg-[#4ade80]/20 text-[#4ade80]'}`}>
              {isPlaying ? <Pause size={14}/> : <Play size={14}/>}
            </button>
            <button onClick={() => setCurrentTime(getMaxTimelineTime())} className="p-2 text-[#648a7e] hover:text-[#2dd4bf]"><SkipForward size={14}/></button>
          </div>
          <select value={timelineView} onChange={(e) => setTimelineView(e.target.value)} className="bg-[#010806] border border-[#0f2922] text-[#648a7e] text-[10px] font-black uppercase px-3 py-2 rounded-lg outline-none focus:border-[#2dd4bf]">
            <option value="hourly">Hourly Log</option>
            <option value="daily">Daily Log</option>
          </select>
        </div>
      </div>

      {/* Campaign Matrix Selector */}
      <div className="flex flex-wrap gap-3">
        {campaigns.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCampaign(c)}
            className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
              selectedCampaign?.id === c.id ? 'bg-[#ff003c] text-white border-[#ff003c]' : 'bg-[#010806] text-[#648a7e] border-[#0f2922] hover:border-[#648a7e]'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {selectedCampaign && (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Left: Summary & Progress */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-[#010806] p-6 rounded-2xl border border-[#0f2922] relative overflow-hidden">
               <div className="flex justify-between items-start mb-6">
                 <h4 className="text-sm font-black text-[#f0fdf4] uppercase tracking-tight">{selectedCampaign.name}</h4>
                 <span className="px-2 py-1 rounded bg-[#ff003c]/10 text-[#ff003c] text-[8px] font-black uppercase border border-[#ff003c]/20">{selectedCampaign.status}</span>
               </div>
               <p className="text-[#648a7e] text-xs font-medium leading-relaxed italic mb-8">"{selectedCampaign.description}"</p>
               
               <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <p className="text-[8px] font-black text-[#648a7e] uppercase mb-1">Signals</p>
                    <p className="text-xl font-black text-[#f0fdf4]">{selectedCampaign.threatCount}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-[#648a7e] uppercase mb-1">Risk Impact</p>
                    <p className="text-xl font-black text-[#ff003c]">{Math.round(selectedCampaign.impact)}</p>
                  </div>
               </div>

               <div className="space-y-2">
                 <div className="flex justify-between text-[9px] font-black text-[#648a7e] uppercase">
                   <span>Progression</span>
                   <span>{Math.round(selectedCampaign.progression)}%</span>
                 </div>
                 <div className="h-1 w-full bg-[#0f2922] rounded-full overflow-hidden">
                    <div className="h-full bg-[#ff003c] shadow-[0_0_10px_#ff003c]" style={{ width: `${selectedCampaign.progression}%` }} />
                 </div>
               </div>
            </div>
          </div>

          {/* Right: Vertical Audit Log */}
          <div className="lg:col-span-2 bg-[#010806]/40 rounded-2xl border border-[#0f2922] p-8">
            <div className="relative pl-10 space-y-12">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-[#0f2922]" />
              {selectedCampaign.timeline.map((event, idx) => {
                const Icon = event.icon;
                return (
                  <div key={idx} className="relative group">
                    <div className={`absolute -left-10 top-0 w-8 h-8 rounded-lg border border-[#0f2922] bg-[#051a14] flex items-center justify-center transition-all group-hover:border-[#2dd4bf] ${event.sev === 'critical' ? 'text-[#ff003c]' : 'text-[#2dd4bf]'}`}>
                      <Icon size={14} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h5 className="text-xs font-black text-[#f0fdf4] uppercase tracking-widest">{event.title}</h5>
                        <span className="text-[9px] font-mono text-[#648a7e]">[{event.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}]</span>
                      </div>
                      <p className="text-[11px] text-[#648a7e] font-medium uppercase tracking-wider">{event.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttackCampaignTimeline;