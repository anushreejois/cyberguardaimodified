/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
// src/components/intelligence/AttackCampaignTimeline.jsx
import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Target, 
  AlertTriangle, 
  Activity, 
  Zap,
  Eye,
  Shield,
  TrendingUp,
  MapPin,
  Globe,
  Play,
  Pause,
  SkipBack,
  SkipForward
} from 'lucide-react';

const AttackCampaignTimeline = ({ csvThreats, correlatedData }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [timelineView, setTimelineView] = useState('hourly'); // hourly, daily, weekly
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  useEffect(() => {
    if (correlatedData?.attackCampaigns) {
      const enrichedCampaigns = enrichCampaignData(correlatedData.attackCampaigns);
      setCampaigns(enrichedCampaigns);
      if (enrichedCampaigns.length > 0 && !selectedCampaign) {
        setSelectedCampaign(enrichedCampaigns[0]);
      }
    }
  }, [correlatedData]);

  // Timeline playback animation
  useEffect(() => {
    if (!isPlaying || campaigns.length === 0) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const maxTime = getMaxTimelineTime();
        return prev >= maxTime ? 0 : prev + (playbackSpeed * 60000); // 1 minute steps
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, campaigns]);

  const enrichCampaignData = (rawCampaigns) => {
    return rawCampaigns.map((campaign, index) => ({
      ...campaign,
      id: campaign.id || `campaign-${index}`,
      timeline: generateCampaignTimeline(campaign),
      progression: calculateCampaignProgression(campaign),
      impact: calculateCampaignImpact(campaign),
      status: determineCampaignStatus(campaign),
      color: getCampaignColor(campaign.maxSeverity)
    }));
  };

  const generateCampaignTimeline = (campaign) => {
    const start = new Date(campaign.startTime);
    const events = [];

    // Initial detection
    events.push({
      time: start,
      type: 'detection',
      title: 'Campaign Detected',
      description: `${campaign.dominantType} activity identified`,
      severity: 'info',
      icon: Target
    });

    // Escalation events (simulated based on campaign data)
    if (campaign.confidence > 70) {
      events.push({
        time: new Date(start.getTime() + 15 * 60000), // +15 minutes
        type: 'escalation',
        title: 'Threat Escalation',
        description: `Confidence increased to ${campaign.confidence}%`,
        severity: 'warning',
        icon: TrendingUp
      });
    }

    // Peak activity
    if (campaign.threatCount > 10) {
      events.push({
        time: new Date(start.getTime() + 45 * 60000), // +45 minutes
        type: 'peak',
        title: 'Peak Activity',
        description: `${campaign.threatCount} concurrent threats`,
        severity: 'critical',
        icon: Activity
      });
    }

    // Current status
    events.push({
      time: new Date(),
      type: 'current',
      title: 'Current Status',
      description: campaign.status || 'Active Monitoring',
      severity: 'info',
      icon: Eye
    });

    return events.sort((a, b) => a.time - b.time);
  };

  const calculateCampaignProgression = (campaign) => {
    const now = new Date();
    const start = new Date(campaign.startTime);
    const elapsed = now - start;
    const estimatedDuration = 2 * 60 * 60 * 1000; // 2 hours

    return Math.min(100, (elapsed / estimatedDuration) * 100);
  };

  const calculateCampaignImpact = (campaign) => {
    let impact = 0;
    impact += campaign.threatCount * 5;
    impact += campaign.uniqueSources * 10;
    impact += campaign.confidence * 0.5;
    
    if (campaign.maxSeverity === 'Critical') impact += 50;
    else if (campaign.maxSeverity === 'High') impact += 30;
    
    return Math.min(100, impact);
  };

  const determineCampaignStatus = (campaign) => {
    const now = new Date();
    const start = new Date(campaign.startTime);
    const elapsed = (now - start) / (60 * 1000); // minutes

    if (elapsed < 30) return 'Emerging';
    if (elapsed < 120) return 'Active';
    if (elapsed < 240) return 'Peak';
    return 'Declining';
  };

  const getCampaignColor = (severity) => {
    const colors = {
      Critical: '#ef4444',
      High: '#f97316',
      Medium: '#eab308',
      Low: '#22c55e'
    };
    return colors[severity] || '#64748b';
  };

  const getMaxTimelineTime = () => {
    if (campaigns.length === 0) return 0;
    const allEvents = campaigns.flatMap(c => c.timeline);
    const maxTime = Math.max(...allEvents.map(e => e.time.getTime()));
    return maxTime;
  };

  const formatTimelineTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isEventActive = (event) => {
    const eventTime = event.time.getTime();
    const current = Date.now() - (Date.now() - currentTime);
    return Math.abs(eventTime - current) < 5 * 60000; // 5 minute window
  };

  return (
    <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
      
      {/* Header - ALIGNED */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-red-800 to-orange-600 bg-clip-text text-transparent flex items-center gap-3">
          <Clock className="text-red-600" />
          Attack Campaign Timeline
        </h3>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Timeline Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentTime(0)}
              className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 p-2 rounded-lg transition-all duration-300"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`backdrop-blur-sm border p-2 rounded-lg transition-all duration-300 ${
                isPlaying 
                  ? 'bg-red-500/20 hover:bg-red-500/30 border-red-300/50 text-red-700'
                  : 'bg-green-500/20 hover:bg-green-500/30 border-green-300/50 text-green-700'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            
            <button
              onClick={() => setCurrentTime(getMaxTimelineTime())}
              className="backdrop-blur-sm bg-blue-500/20 hover:bg-blue-500/30 border border-blue-300/50 text-blue-700 p-2 rounded-lg transition-all duration-300"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* View Toggle */}
          <select 
            value={timelineView}
            onChange={(e) => setTimelineView(e.target.value)}
            className="backdrop-blur-sm bg-white/60 border border-white/50 text-blue-800 px-3 py-2 rounded-lg text-sm min-w-[120px]"
          >
            <option value="hourly">Hourly View</option>
            <option value="daily">Daily View</option>
            <option value="weekly">Weekly View</option>
          </select>
        </div>
      </div>

      {campaigns.length > 0 ? (
        <>
          {/* Campaign Selector - ALIGNED */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-3">
              {campaigns.map((campaign, index) => (
                <button
                  key={campaign.id}
                  onClick={() => setSelectedCampaign(campaign)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 border min-w-[140px] ${
                    selectedCampaign?.id === campaign.id
                      ? 'bg-red-500/20 border-red-300/50 text-red-700'
                      : 'backdrop-blur-sm bg-white/40 border-white/50 text-blue-700 hover:bg-white/60'
                  }`}
                >
                  {campaign.name}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Campaign Details - PROPERLY ALIGNED */}
          {selectedCampaign && (
            <div className="mb-6 backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-6">
              
              {/* Campaign Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-red-900 mb-2">{selectedCampaign.name}</h4>
                  <p className="text-blue-700/80 leading-relaxed">{selectedCampaign.description}</p>
                </div>
                
                <div className="flex flex-col items-start lg:items-end gap-2">
                  <div className={`text-sm px-4 py-2 rounded-full font-semibold border ${
                    selectedCampaign.status === 'Emerging' ? 'bg-yellow-500/20 text-yellow-700 border-yellow-300/50' :
                    selectedCampaign.status === 'Active' ? 'bg-red-500/20 text-red-700 border-red-300/50' :
                    selectedCampaign.status === 'Peak' ? 'bg-red-600/20 text-red-800 border-red-400/50' :
                    'bg-orange-500/20 text-orange-700 border-orange-300/50'
                  }`}>
                    {selectedCampaign.status}
                  </div>
                </div>
              </div>

              {/* Campaign Metrics - ALIGNED GRID */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-white/20 rounded-xl border border-white/30">
                  <div className="text-2xl font-bold text-red-600 mb-1">{selectedCampaign.threatCount}</div>
                  <div className="text-sm text-blue-600/70 font-medium">Threats</div>
                </div>
                <div className="text-center p-4 bg-white/20 rounded-xl border border-white/30">
                  <div className="text-2xl font-bold text-orange-600 mb-1">{selectedCampaign.uniqueSources}</div>
                  <div className="text-sm text-blue-600/70 font-medium">Sources</div>
                </div>
                <div className="text-center p-4 bg-white/20 rounded-xl border border-white/30">
                  <div className="text-2xl font-bold text-purple-600 mb-1">{selectedCampaign.confidence}%</div>
                  <div className="text-sm text-blue-600/70 font-medium">Confidence</div>
                </div>
                <div className="text-center p-4 bg-white/20 rounded-xl border border-white/30">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{Math.round(selectedCampaign.impact)}</div>
                  <div className="text-sm text-blue-600/70 font-medium">Impact Score</div>
                </div>
              </div>

              {/* Progress Bar - ALIGNED */}
              <div className="bg-white/20 rounded-xl p-4 border border-white/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-blue-900">Campaign Progression</span>
                  <span className="text-sm font-bold text-blue-700">{Math.round(selectedCampaign.progression)}%</span>
                </div>
                <div className="w-full bg-blue-200/30 rounded-full h-3 border border-blue-200/50">
                  <div 
                    className="h-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-500 relative"
                    style={{ width: `${selectedCampaign.progression}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Timeline Visualization - PROPERLY ALIGNED */}
          {selectedCampaign && (
            <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-6">
              <h4 className="text-lg font-bold text-blue-900 mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Event Timeline
              </h4>

              {/* Timeline Container - FIXED ALIGNMENT */}
              <div className="relative pl-8">
                {/* Timeline Vertical Line - PROPERLY POSITIONED */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-500 via-orange-500 to-blue-500"></div>

                {/* Timeline Events - ALIGNED */}
                <div className="space-y-8">
                  {selectedCampaign.timeline.map((event, index) => {
                    const isActive = isEventActive(event);
                    const IconComponent = event.icon;
                    
                    return (
                      <div 
                        key={index} 
                        className={`relative transition-all duration-300 ${
                          isActive ? 'scale-[1.02] bg-white/30 rounded-xl p-3 -ml-3' : ''
                        }`}
                      >
                        
                        {/* Timeline Dot - PROPERLY POSITIONED */}
                        <div className={`absolute -left-8 top-1 flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow-lg transition-all duration-300 ${
                          event.severity === 'critical' ? 'bg-red-500 text-white' :
                          event.severity === 'warning' ? 'bg-orange-500 text-white' :
                          'bg-blue-500 text-white'
                        } ${isActive ? 'animate-pulse scale-110' : ''}`}>
                          <IconComponent className="w-4 h-4" />
                        </div>

                        {/* Event Content - PROPERLY ALIGNED */}
                        <div className="ml-4">
                          {/* Event Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                            <h5 className="text-lg font-semibold text-blue-900">{event.title}</h5>
                            <span className="text-sm text-blue-600/80 bg-white/40 px-3 py-1 rounded-full border border-white/30 font-mono">
                              {formatTimelineTime(event.time)}
                            </span>
                          </div>
                          
                          {/* Event Description */}
                          <div className="mb-3">
                            <p className="text-blue-700/90 flex items-center gap-2">
                              <span>→</span>
                              <span>{event.description}</span>
                            </p>
                          </div>
                          
                          {/* Event Metadata - ALIGNED */}
                          <div className="flex flex-wrap items-center gap-4 text-xs">
                            <span className="flex items-center gap-2 text-blue-600/70 bg-white/20 px-2 py-1 rounded-full">
                              <Clock className="w-3 h-3" />
                              {event.time.toLocaleDateString()}
                            </span>
                            <span className={`px-3 py-1 rounded-full border font-medium ${
                              event.severity === 'critical' ? 'bg-red-100/50 text-red-700 border-red-300/50' :
                              event.severity === 'warning' ? 'bg-orange-100/50 text-orange-700 border-orange-300/50' :
                              'bg-blue-100/50 text-blue-700 border-blue-300/50'
                            }`}>
                              {event.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Playback Speed Control - CENTERED & ALIGNED */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 p-4 bg-white/20 rounded-xl border border-white/30">
            <span className="text-sm font-semibold text-blue-700">Playback Speed:</span>
            <div className="flex items-center gap-2">
              {[0.5, 1, 2, 4].map(speed => (
                <button
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 min-w-[50px] ${
                    playbackSpeed === speed
                      ? 'bg-blue-500/30 text-blue-700 border-2 border-blue-300/50 shadow-md'
                      : 'bg-white/20 text-blue-600/70 border border-white/30 hover:bg-blue-500/10 hover:text-blue-700'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <Clock className="w-16 h-16 text-blue-300 mx-auto mb-4" />
          <h4 className="text-xl font-semibold text-blue-800 mb-2">No Active Campaigns</h4>
          <p className="text-blue-600/70 max-w-md mx-auto">
            Attack campaign timelines will appear here when coordinated threats are detected from your CSV data.
          </p>
        </div>
      )}
    </div>
  );
};

export default AttackCampaignTimeline;
