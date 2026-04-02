import React from 'react';

const ThreatMetricsOverview = () => {
  // Mock data for Phase 1 (will be replaced with real data in Phase 5)
  const metrics = [
    {
      id: 'active-threats',
      title: 'Active Threats',
      value: 24,
      unit: '',
      change: '+12%',
      changeType: 'increase',
      icon: '🚨',
      bgColor: 'from-red-500/20 to-red-600/10',
      borderColor: 'border-red-500/30',
      iconBg: 'bg-red-500/20'
    },
    {
      id: 'mttd',
      title: 'Mean Time to Detect',
      value: '4.2',
      unit: 'min',
      change: '-8%',
      changeType: 'decrease',
      icon: '⏱️',
      bgColor: 'from-green-500/20 to-green-600/10',
      borderColor: 'border-green-500/30',
      iconBg: 'bg-green-500/20'
    },
    {
      id: 'vulnerabilities',
      title: 'Vulnerabilities',
      value: 156,
      unit: '',
      change: '+5%',
      changeType: 'increase',
      icon: '🔍',
      bgColor: 'from-yellow-500/20 to-yellow-600/10',
      borderColor: 'border-yellow-500/30',
      iconBg: 'bg-yellow-500/20'
    },
    {
      id: 'risk-score',
      title: 'Risk Score',
      value: 7.8,
      unit: '/10',
      change: '-3%',
      changeType: 'decrease',
      icon: '📊',
      bgColor: 'from-cyan-500/20 to-cyan-600/10',
      borderColor: 'border-cyan-500/30',
      iconBg: 'bg-cyan-500/20'
    },
    {
      id: 'incidents',
      title: 'Security Incidents',
      value: 8,
      unit: 'today',
      change: '+2',
      changeType: 'increase',
      icon: '⚠️',
      bgColor: 'from-orange-500/20 to-orange-600/10',
      borderColor: 'border-orange-500/30',
      iconBg: 'bg-orange-500/20'
    },
    {
      id: 'compliance',
      title: 'Compliance Score',
      value: 94,
      unit: '%',
      change: '+1%',
      changeType: 'increase',
      icon: '✅',
      bgColor: 'from-blue-500/20 to-blue-600/10',
      borderColor: 'border-blue-500/30',
      iconBg: 'bg-blue-500/20'
    }
  ];

  const getChangeColor = (changeType) => {
    return changeType === 'increase' 
      ? 'text-red-400' 
      : 'text-green-400';
  };

  const getChangeIcon = (changeType) => {
    return changeType === 'increase' ? '↗️' : '↘️';
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Threat Metrics Overview</h2>
          <p className="text-gray-400 mt-1">Key performance indicators for security monitoring</p>
        </div>
        <div className="text-sm text-gray-400">
          Updated 2 minutes ago
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${metric.bgColor} 
                       backdrop-blur-sm border ${metric.borderColor} p-6 hover:scale-105 
                       transition-transform duration-200 cursor-pointer group`}
          >
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
              <div className="w-full h-full bg-gradient-to-br from-white to-transparent rounded-full transform translate-x-8 -translate-y-8"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${metric.iconBg} rounded-lg flex items-center justify-center text-xl`}>
                  {metric.icon}
                </div>
                <div className={`flex items-center space-x-1 text-sm ${getChangeColor(metric.changeType)}`}>
                  <span>{getChangeIcon(metric.changeType)}</span>
                  <span className="font-medium">{metric.change}</span>
                </div>
              </div>
              
              {/* Value */}
              <div className="mb-2">
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-bold text-white">
                    {typeof metric.value === 'number' && metric.value > 1000 
                      ? (metric.value / 1000).toFixed(1) + 'k' 
                      : metric.value}
                  </span>
                  {metric.unit && (
                    <span className="text-lg text-gray-400">{metric.unit}</span>
                  )}
                </div>
              </div>
              
              {/* Title */}
              <div>
                <h3 className="text-gray-300 font-medium">{metric.title}</h3>
              </div>
            </div>

            {/* Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatMetricsOverview;
