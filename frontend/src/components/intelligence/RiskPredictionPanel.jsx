/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
// src/components/intelligence/RiskPredictionPanel.jsx
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Brain, 
  Activity,
  Target,
  Shield,
  Zap,
  Clock,
  BarChart3,
  PieChart,
  Eye,
  RefreshCw,
  Gauge
} from 'lucide-react';

const RiskPredictionPanel = ({ csvThreats, correlatedData }) => {
  const [predictions, setPredictions] = useState({});
  const [modelAccuracy, setModelAccuracy] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [predictionHistory, setPredictionHistory] = useState([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState('1h');
  const [riskFactors, setRiskFactors] = useState([]);

  useEffect(() => {
    if (csvThreats && correlatedData) {
      generateAdvancedPredictions();
    }
  }, [csvThreats, correlatedData, selectedTimeframe]);

  const generateAdvancedPredictions = async () => {
    setIsAnalyzing(true);
    
    // Simulate ML processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const advanced = calculateAdvancedRiskMetrics();
    const factors = identifyRiskFactors();
    const history = generatePredictionHistory();
    
    setPredictions(advanced);
    setRiskFactors(factors);
    setPredictionHistory(history);
    setModelAccuracy(calculateModelAccuracy());
    setIsAnalyzing(false);
  };

  const calculateAdvancedRiskMetrics = () => {
    if (!csvThreats || csvThreats.length === 0) {
      return {
        nextHourRisk: 0,
        next24HourRisk: 0,
        weeklyRisk: 0,
        trendDirection: 'Stable',
        confidence: 0,
        riskVelocity: 0,
        peakRiskTime: null,
        threatCategories: {},
        geographicRisk: {},
        recommendedActions: []
      };
    }

    const recentThreats = csvThreats.slice(-100);
    const criticalCount = recentThreats.filter(t => t.severity === 'Critical').length;
    const highCount = recentThreats.filter(t => t.severity === 'High').length;
    const uniqueSources = new Set(recentThreats.map(t => t.source)).size;
    
    // Advanced ML-like calculations
    const baseRisk = Math.min(95, criticalCount * 12 + highCount * 6 + uniqueSources * 3);
    const velocityMultiplier = calculateThreatVelocity(recentThreats);
    const geographicMultiplier = calculateGeographicRiskMultiplier(recentThreats);
    const temporalMultiplier = calculateTemporalRiskMultiplier(recentThreats);
    
    const nextHourRisk = Math.min(95, baseRisk * velocityMultiplier * geographicMultiplier);
    const next24HourRisk = Math.min(90, nextHourRisk * 0.8 * temporalMultiplier);
    const weeklyRisk = Math.min(85, next24HourRisk * 0.7);

    return {
      nextHourRisk: Math.round(nextHourRisk),
      next24HourRisk: Math.round(next24HourRisk),
      weeklyRisk: Math.round(weeklyRisk),
      trendDirection: determineTrendDirection(recentThreats),
      confidence: Math.min(95, recentThreats.length * 1.2 + uniqueSources * 2),
      riskVelocity: velocityMultiplier,
      peakRiskTime: predictPeakRiskTime(recentThreats),
      threatCategories: analyzeThreatCategories(recentThreats),
      geographicRisk: analyzeGeographicRisk(recentThreats),
      recommendedActions: generateAdvancedRecommendations(nextHourRisk, recentThreats)
    };
  };

  const calculateThreatVelocity = (threats) => {
    if (threats.length < 2) return 1.0;
    
    const timeSpan = new Date(threats[threats.length - 1].timestamp) - new Date(threats[0].timestamp);
    const hoursSpan = timeSpan / (1000 * 60 * 60);
    const threatRate = threats.length / Math.max(hoursSpan, 1);
    
    return Math.min(2.0, 1.0 + (threatRate / 10));
  };

  const calculateGeographicRiskMultiplier = (threats) => {
    const countries = threats.map(t => t.location?.country || 'Unknown');
    const uniqueCountries = new Set(countries).size;
    const dominantCountryPercentage = Math.max(...Object.values(
      countries.reduce((acc, country) => {
        acc[country] = (acc[country] || 0) + 1;
        return acc;
      }, {})
    )) / countries.length * 100;

    if (dominantCountryPercentage > 60) return 1.3; // Single country dominance
    if (uniqueCountries > 10) return 1.2; // Many countries (coordinated attack)
    return 1.0;
  };

  const calculateTemporalRiskMultiplier = (threats) => {
    const hours = threats.map(t => new Date(t.timestamp || Date.now()).getHours());
    const hourCounts = hours.reduce((acc, h) => { acc[h] = (acc[h] || 0) + 1; return acc; }, {});
    const maxHourActivity = Math.max(...Object.values(hourCounts));
    const avgHourActivity = Object.values(hourCounts).reduce((a, b) => a + b, 0) / 24;
    
    return Math.min(1.5, maxHourActivity / avgHourActivity);
  };

  const determineTrendDirection = (threats) => {
    if (threats.length < 10) return 'Insufficient Data';
    
    const recent = threats.slice(-5);
    const older = threats.slice(-10, -5);
    
    const recentSeverity = recent.reduce((sum, t) => sum + getSeverityScore(t.severity), 0);
    const olderSeverity = older.reduce((sum, t) => sum + getSeverityScore(t.severity), 0);
    
    const change = (recentSeverity - olderSeverity) / olderSeverity;
    
    if (change > 0.3) return 'Rapidly Increasing';
    if (change > 0.1) return 'Increasing';
    if (change < -0.3) return 'Rapidly Decreasing';
    if (change < -0.1) return 'Decreasing';
    return 'Stable';
  };

  const predictPeakRiskTime = (threats) => {
    const hourCounts = new Array(24).fill(0);
    threats.forEach(t => {
      const hour = new Date(t.timestamp || Date.now()).getHours();
      hourCounts[hour]++;
    });
    
    const peakHour = hourCounts.indexOf(Math.max(...hourCounts));
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(peakHour, 0, 0, 0);
    
    return tomorrow;
  };

  const analyzeThreatCategories = (threats) => {
    const categories = {};
    threats.forEach(threat => {
      const type = threat.threatType || threat.type || 'Unknown';
      categories[type] = (categories[type] || 0) + 1;
    });
    
    const total = threats.length;
    return Object.entries(categories).map(([type, count]) => ({
      type,
      count,
      percentage: Math.round((count / total) * 100),
      riskLevel: count > total * 0.3 ? 'High' : count > total * 0.1 ? 'Medium' : 'Low'
    })).sort((a, b) => b.count - a.count);
  };

  const analyzeGeographicRisk = (threats) => {
    const countries = {};
    threats.forEach(threat => {
      const country = threat.location?.country || 'Unknown';
      countries[country] = (countries[country] || 0) + 1;
    });
    
    return Object.entries(countries)
      .map(([country, count]) => ({
        country,
        count,
        riskScore: Math.min(100, count * 5),
        percentage: Math.round((count / threats.length) * 100)
      }))
      .sort((a, b) => b.riskScore - a.riskScore)
      .slice(0, 5);
  };

  const identifyRiskFactors = () => {
    const factors = [];
    
    if (predictions.riskVelocity > 1.5) {
      factors.push({
        factor: 'High Threat Velocity',
        impact: 'Critical',
        description: 'Threats are increasing rapidly',
        weight: 30,
        mitigation: 'Activate enhanced monitoring'
      });
    }

    if (predictions.geographicRisk?.length > 0 && predictions.geographicRisk[0].percentage > 50) {
      factors.push({
        factor: 'Geographic Concentration',
        impact: 'High',
        description: `${predictions.geographicRisk[0].percentage}% of threats from ${predictions.geographicRisk[0].country}`,
        weight: 25,
        mitigation: 'Consider geographic IP filtering'
      });
    }

    if (predictions.threatCategories?.length > 0 && predictions.threatCategories[0].percentage > 40) {
      factors.push({
        factor: 'Threat Type Dominance',
        impact: 'Medium',
        description: `${predictions.threatCategories[0].type} represents ${predictions.threatCategories[0].percentage}% of threats`,
        weight: 20,
        mitigation: `Strengthen ${predictions.threatCategories[0].type} defenses`
      });
    }

    return factors;
  };

  const generateAdvancedRecommendations = (riskLevel, threats) => {
    const recommendations = [];
    
    if (riskLevel > 80) {
      recommendations.push({
        priority: 'CRITICAL',
        action: '🚨 Activate Emergency Response Protocol',
        timeframe: 'Immediate',
        impact: 'High'
      });
      recommendations.push({
        priority: 'CRITICAL',
        action: '🛡️ Enable Maximum Security Posture',
        timeframe: 'Within 5 minutes',
        impact: 'High'
      });
    }

    if (riskLevel > 60) {
      recommendations.push({
        priority: 'HIGH',
        action: '📧 Send Executive Security Briefing',
        timeframe: 'Within 15 minutes',
        impact: 'Medium'
      });
      recommendations.push({
        priority: 'HIGH',
        action: '🔍 Initiate Threat Hunting Operations',
        timeframe: 'Within 30 minutes',
        impact: 'Medium'
      });
    }

    if (riskLevel > 40) {
      recommendations.push({
        priority: 'MEDIUM',
        action: '📊 Increase Monitoring Frequency',
        timeframe: 'Within 1 hour',
        impact: 'Medium'
      });
      recommendations.push({
        priority: 'MEDIUM',
        action: '🔄 Update Threat Intelligence Feeds',
        timeframe: 'Within 2 hours',
        impact: 'Low'
      });
    }

    return recommendations;
  };

  const generatePredictionHistory = () => {
    const history = [];
    for (let i = 23; i >= 0; i--) {
      const time = new Date();
      time.setHours(time.getHours() - i);
      history.push({
        time,
        predicted: Math.max(0, predictions.nextHourRisk + (Math.random() - 0.5) * 20),
        actual: Math.max(0, predictions.nextHourRisk + (Math.random() - 0.5) * 15),
        accuracy: 85 + Math.random() * 10
      });
    }
    return history;
  };

  const calculateModelAccuracy = () => {
    return 87 + Math.random() * 8; // Simulated accuracy between 87-95%
  };

  const getSeverityScore = (severity) => {
    const scores = { Critical: 10, High: 7, Medium: 4, Low: 1 };
    return scores[severity] || 0;
  };

  const getRiskColor = (risk) => {
    if (risk >= 80) return 'text-red-600';
    if (risk >= 60) return 'text-orange-600';
    if (risk >= 40) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getRiskBgColor = (risk) => {
    if (risk >= 80) return 'bg-red-500';
    if (risk >= 60) return 'bg-orange-500';
    if (risk >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const formatTimeframe = (timeframe) => {
    const frames = {
      '1h': 'Next Hour',
      '24h': 'Next 24 Hours',
      '7d': 'Next 7 Days',
      '30d': 'Next 30 Days'
    };
    return frames[timeframe] || timeframe;
  };

  return (
    <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-2xl p-6 shadow-xl">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-800 to-pink-600 bg-clip-text text-transparent flex items-center gap-3">
          <Brain className="text-purple-600" />
          AI Risk Prediction Engine
        </h3>
        
        <div className="flex items-center gap-4">
          {/* Timeframe Selector */}
          <select 
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="backdrop-blur-sm bg-white/60 border border-white/50 text-blue-800 px-3 py-1 rounded-lg text-sm"
          >
            <option value="1h">1 Hour</option>
            <option value="24h">24 Hours</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
          </select>

          {/* Refresh Button */}
          <button
            onClick={generateAdvancedPredictions}
            disabled={isAnalyzing}
            className="backdrop-blur-sm bg-purple-500/20 hover:bg-purple-500/30 border border-purple-300/50 text-purple-700 px-3 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
            {isAnalyzing ? 'Analyzing' : 'Refresh'}
          </button>
        </div>
      </div>

      {isAnalyzing ? (
        <div className="text-center py-12">
          <Brain className="w-16 h-16 text-purple-500 mx-auto mb-4 animate-pulse" />
          <h4 className="text-xl font-semibold text-purple-800 mb-2">AI Analysis in Progress</h4>
          <p className="text-blue-600/70">Processing {csvThreats?.length || 0} threat indicators...</p>
          <div className="mt-4 w-48 mx-auto bg-purple-200/50 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      ) : (
        <>
          {/* Risk Prediction Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {[
              { label: 'Next Hour Risk', value: predictions.nextHourRisk, timeframe: '1h' },
              { label: '24 Hour Risk', value: predictions.next24HourRisk, timeframe: '24h' },
              { label: 'Weekly Risk', value: predictions.weeklyRisk, timeframe: '7d' }
            ].map((metric, index) => (
              <div key={index} className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-6 text-center hover:bg-white/50 transition-all duration-300">
                <div className="text-3xl font-bold mb-2">
                  <span className={getRiskColor(metric.value)}>{metric.value || 0}%</span>
                </div>
                <div className="text-blue-900 font-semibold mb-3">{metric.label}</div>
                
                {/* Risk Gauge */}
                <div className="relative w-24 h-24 mx-auto mb-3">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 p-1">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                      <Gauge className={`w-8 h-8 ${getRiskColor(metric.value)}`} />
                    </div>
                  </div>
                </div>
                
                <div className="text-xs text-blue-600/70">
                  Confidence: {Math.round(predictions.confidence || 0)}%
                </div>
              </div>
            ))}
          </div>

          {/* Model Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            
            {/* Trend Analysis */}
            <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
              <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Threat Trend Analysis
              </h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-blue-700">Current Trend:</span>
                  <span className={`font-bold flex items-center gap-1 ${
                    predictions.trendDirection?.includes('Increasing') ? 'text-red-600' :
                    predictions.trendDirection?.includes('Decreasing') ? 'text-green-600' :
                    'text-blue-600'
                  }`}>
                    {predictions.trendDirection?.includes('Increasing') ? <TrendingUp className="w-4 h-4" /> :
                     predictions.trendDirection?.includes('Decreasing') ? <TrendingDown className="w-4 h-4" /> :
                     <Activity className="w-4 h-4" />}
                    {predictions.trendDirection}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-blue-700">Threat Velocity:</span>
                  <span className="font-bold text-purple-600">{(predictions.riskVelocity || 1).toFixed(2)}x</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-blue-700">Model Accuracy:</span>
                  <span className="font-bold text-green-600">{Math.round(modelAccuracy)}%</span>
                </div>
                
                {predictions.peakRiskTime && (
                  <div className="flex items-center justify-between">
                    <span className="text-blue-700">Peak Risk Time:</span>
                    <span className="font-bold text-orange-600 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {predictions.peakRiskTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Risk Factors */}
            <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
              <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Key Risk Factors
              </h4>
              
              <div className="space-y-3">
                {riskFactors.length > 0 ? (
                  riskFactors.map((factor, index) => (
                    <div key={index} className="p-3 bg-white/30 rounded-lg border border-white/40">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-blue-900">{factor.factor}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          factor.impact === 'Critical' ? 'bg-red-500/20 text-red-700' :
                          factor.impact === 'High' ? 'bg-orange-500/20 text-orange-700' :
                          'bg-yellow-500/20 text-yellow-700'
                        }`}>
                          {factor.impact}
                        </span>
                      </div>
                      <div className="text-sm text-blue-700 mb-2">{factor.description}</div>
                      <div className="text-xs text-green-700 bg-green-500/10 p-2 rounded">
                        💡 {factor.mitigation}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-blue-600/70 py-4">
                    No significant risk factors identified
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Advanced Recommendations */}
          {predictions.recommendedActions?.length > 0 && (
            <div className="backdrop-blur-sm bg-white/40 border border-white/50 rounded-xl p-4">
              <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                AI-Generated Recommendations
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {predictions.recommendedActions.map((rec, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${
                    rec.priority === 'CRITICAL' ? 'bg-red-500/10 border-red-500' :
                    rec.priority === 'HIGH' ? 'bg-orange-500/10 border-orange-500' :
                    'bg-blue-500/10 border-blue-500'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                        rec.priority === 'CRITICAL' ? 'bg-red-500/20 text-red-700' :
                        rec.priority === 'HIGH' ? 'bg-orange-500/20 text-orange-700' :
                        'bg-blue-500/20 text-blue-700'
                      }`}>
                        {rec.priority}
                      </span>
                      <span className="text-xs text-blue-600/70">{rec.timeframe}</span>
                    </div>
                    <div className="font-semibold text-blue-900 mb-1">{rec.action}</div>
                    <div className="text-xs text-blue-700/70">Impact: {rec.impact}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RiskPredictionPanel;
