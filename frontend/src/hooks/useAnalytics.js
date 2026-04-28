/* eslint-disable react-hooks/exhaustive-deps */
// frontend/src/hooks/useAnalytics.js
import { useState, useEffect, useCallback, useRef } from 'react';
import analyticsService from '../services/analytics/analyticsService';

const useAnalytics = (autoRefresh = true, refreshInterval = 30000) => {
  const [data, setData] = useState({
    threatMetrics: {},
    chartData: {},
    riskAnalysis: {},
    alerts: []
  });
  
  // States for lifecycle management
  const [loading, setLoading] = useState(true);        // Primary synchronization
  const [refreshing, setRefreshing] = useState(false); // Background re-alignment
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Ref to handle request cancellation (AbortController)
  const abortControllerRef = useRef(null);

  /**
   * Core Data Acquisition Logic
   * @param {boolean} isManual - If true, triggers full loading state
   */
  const fetchData = useCallback(async (isManual = false) => {
    // 1. Cancel any existing pending requests to avoid race conditions
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      // UI Feedback logic
      if (isManual || !lastUpdated) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      
      setError(null);
      
      // 🚀 Request intelligence from service layer
      // (Optional: update your service to accept { signal })
      const dashboardData = await analyticsService.getDashboardData({ 
        signal: controller.signal 
      });
      
      setData(dashboardData || {
        threatMetrics: {},
        chartData: {},
        riskAnalysis: {},
        alerts: []
      });
      
      setLastUpdated(new Date());
    } catch (err) {
      // Only report error if it wasn't a manual cancellation
      if (err.name !== 'AbortError') {
        setError(err.message || 'Neural Link Error: Analytics Data Interrupted');
        console.error('[useAnalytics] Sync Failure:', err);
      }
    } finally {
      // Ensure UI states reset even on error
      setLoading(false);
      setRefreshing(false);
    }
  }, [lastUpdated]);

  /**
   * Target Specific Metrics Fetch
   */
  const fetchThreatMetrics = useCallback(async (timeRange = '24h') => {
    try {
      setRefreshing(true);
      const metrics = await analyticsService.getThreatMetrics(timeRange);
      setData(prev => ({ ...prev, threatMetrics: metrics }));
      return metrics;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setRefreshing(false);
    }
  }, []);

  /**
   * Target Specific Chart Matrix Fetch
   */
  const fetchChartData = useCallback(async (chartType, timeRange = '7d') => {
    try {
      setRefreshing(true);
      const chartData = await analyticsService.getChartData(chartType, timeRange);
      setData(prev => ({ 
        ...prev, 
        chartData: { ...prev.chartData, [chartType]: chartData }
      }));
      return chartData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setRefreshing(false);
    }
  }, []);

  /**
   * Manual System Refresh
   */
  const refresh = useCallback(() => {
    fetchData(true);
  }, [fetchData]);

  // Initial Bootstrapping
  useEffect(() => {
    fetchData();
    
    // Cleanup on unmount
    return () => {
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []); // Only on mount

  // Auto-Refresh Logic (Neural Link Maintenance)
  useEffect(() => {
    if (!autoRefresh || refreshInterval <= 0) return;

    const interval = setInterval(() => {
      fetchData(false);
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, fetchData]);

  return {
    // Intelligence Data
    data,
    threatMetrics: data.threatMetrics,
    chartData: data.chartData,
    riskAnalysis: data.riskAnalysis,
    alerts: data.alerts,
    
    // System States
    loading,
    refreshing, // Enhanced: track background syncs
    error,
    lastUpdated,
    
    // Commands
    refresh,
    fetchThreatMetrics,
    fetchChartData,
    
    // Telemetry Utils
    isStale: lastUpdated && (Date.now() - lastUpdated.getTime()) > refreshInterval,
    hasData: data.threatMetrics && Object.keys(data.threatMetrics).length > 0
  };
};

export default useAnalytics;