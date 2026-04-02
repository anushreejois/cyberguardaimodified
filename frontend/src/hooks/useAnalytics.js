// frontend/src/hooks/useAnalytics.js
import { useState, useEffect, useCallback } from 'react';
import analyticsService from '../services/analytics/analyticsService';

const useAnalytics = (autoRefresh = true, refreshInterval = 30000) => {
  const [data, setData] = useState({
    threatMetrics: {},
    chartData: {},
    riskAnalysis: {},
    alerts: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch analytics data
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const dashboardData = await analyticsService.getDashboardData();
      setData(dashboardData);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || 'Failed to fetch analytics data');
      console.error('Analytics fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch specific threat metrics
  const fetchThreatMetrics = useCallback(async (timeRange = '24h') => {
    try {
      const metrics = await analyticsService.getThreatMetrics(timeRange);
      setData(prev => ({ ...prev, threatMetrics: metrics }));
      return metrics;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Fetch chart data
  const fetchChartData = useCallback(async (chartType, timeRange = '7d') => {
    try {
      const chartData = await analyticsService.getChartData(chartType, timeRange);
      setData(prev => ({ 
        ...prev, 
        chartData: { ...prev.chartData, [chartType]: chartData }
      }));
      return chartData;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Refresh all data
  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh setup
  useEffect(() => {
    if (!autoRefresh || refreshInterval <= 0) return;

    const interval = setInterval(() => {
      fetchData();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, fetchData]);

  return {
    // Data
    data,
    threatMetrics: data.threatMetrics,
    chartData: data.chartData,
    riskAnalysis: data.riskAnalysis,
    alerts: data.alerts,
    
    // State
    loading,
    error,
    lastUpdated,
    
    // Actions
    refresh,
    fetchThreatMetrics,
    fetchChartData,
    
    // Utils
    isStale: lastUpdated && (Date.now() - lastUpdated.getTime()) > refreshInterval,
    hasData: Object.keys(data.threatMetrics).length > 0
  };
};

export default useAnalytics;
