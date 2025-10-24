/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Database, BarChart3, Shield, AlertTriangle, Eye, Zap, Globe, Activity } from 'lucide-react';

const CSVAnalytics = () => {
  const [csvData, setCsvData] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeDataset, setActiveDataset] = useState('threats');
  const [, setError] = useState('');

  const datasets = {
    threats: {
      name: 'Threat Intelligence',
      file: '/assets/data/datasets/threat data set/Cyber-Threat-Intelligence-Custom-Data_new_processed.csv',
      color: 'slate',
      icon: AlertTriangle,
      description: 'Global threat intelligence and attack vectors'
    },
    advanced: {
      name: 'Advanced Cybersecurity',
      file: '/assets/data/datasets/threat data set/advanced_cybersecurity_data.csv',
      color: 'blue', 
      icon: Shield,
      description: 'Advanced persistent threats and security metrics'
    },
    breaches: {
      name: 'Data Breaches',
      file: '/assets/data/datasets/threat data set/Data_Breach_Notifications_Affecting_Washington_Residents__Personal_Information_Breakdown.csv',
      color: 'indigo',
      icon: Database,
      description: 'Data breach incidents and impact analysis'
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
                  data: results.data.slice(0, 100), // First 100 rows for performance
                  totalRows: results.data.length,
                  columns: results.meta.fields || []
                };
              },
              error: (error) => {
                console.error(`Error parsing ${dataset.name}:`, error);
              }
            });
          } catch (error) {
            console.error(`Error loading ${dataset.name}:`, error);
            loadedData[key] = {
              ...dataset,
              data: [],
              totalRows: 0,
              columns: [],
              error: 'Failed to load dataset'
            };
          }
        }

        setCsvData(loadedData);
      } catch (error) {
        setError('Failed to load CSV data');
      } finally {
        setLoading(false);
      }
    };

    loadCSVData();
  }, []);

  const getColorClasses = (color) => {
    const colors = {
      slate: 'bg-white/10 border-white/20 text-white backdrop-blur-xl shadow-lg shadow-white/10',
      blue: 'bg-blue-800/60 border-blue-600/40 text-blue-100 backdrop-blur-xl shadow-lg shadow-blue-800/20',
      indigo: 'bg-indigo-800/60 border-indigo-600/40 text-indigo-100 backdrop-blur-xl shadow-lg shadow-indigo-800/20'
    };
    return colors[color] || colors.slate;
  };

  const getInactiveClasses = () => {
    return 'bg-slate-700/60 border-white/10 text-slate-300 hover:border-white/20 hover:text-white backdrop-blur-xl shadow-lg shadow-slate-700/20';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
        {/* Ice Crystal Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-12 shadow-lg shadow-slate-900/50">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-6 shadow-lg shadow-white/20"></div>
                <h3 className="text-2xl font-bold text-white mb-3 drop-shadow-lg">Processing CSV Data</h3>
                <p className="text-slate-300/90 text-lg">Loading cybersecurity datasets with Ice Crystal precision...</p>
                
                {/* Loading indicators */}
                <div className="mt-8 space-y-3">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-2 h-2 bg-white/80 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                  <p className="text-slate-400 text-sm">Parsing threat intelligence...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentDataset = csvData[activeDataset];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 relative overflow-hidden">
      {/* Ice Crystal Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
        
        {/* Floating Data Particles */}
        <div className="absolute top-20 left-1/4 w-3 h-3 bg-white/60 rounded-full blur-sm animate-bounce shadow-lg shadow-white/20"></div>
        <div className="absolute top-32 right-1/3 w-2 h-2 bg-slate-200/80 rounded-full blur-sm animate-ping shadow-lg shadow-slate-200/30"></div>
        <div className="absolute bottom-32 left-1/3 w-1 h-1 bg-white/90 rounded-full blur-sm animate-pulse shadow-lg shadow-white/40"></div>
      </div>

      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 mx-auto mb-4 backdrop-blur-xl">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
              Cybersecurity Data Analytics
            </h1>
            <p className="text-slate-300/90 text-lg">Real-time analysis of threat intelligence datasets</p>
          </div>

          {/* Dataset Selection */}
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {Object.entries(datasets).map(([key, dataset]) => {
              const data = csvData[key];
              const Icon = dataset.icon;
              const isActive = activeDataset === key;
              
              return (
                <button
                  key={key}
                  onClick={() => setActiveDataset(key)}
                  className={`flex-shrink-0 p-6 rounded-xl border-2 transition-all duration-300 min-w-[200px] ${
                    isActive ? getColorClasses(dataset.color) : getInactiveClasses()
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon className="w-6 h-6" />
                    <div className="text-lg font-bold">
                      {data?.totalRows?.toLocaleString() || 0}
                    </div>
                  </div>
                  <div className="text-sm font-semibold mb-1">{dataset.name}</div>
                  <div className="text-xs opacity-75 mb-2">
                    {data?.columns?.length || 0} columns
                  </div>
                  <div className="text-xs opacity-60">
                    {dataset.description}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dataset Overview */}
          {currentDataset && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Data Preview */}
              <div className="lg:col-span-2">
                <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-slate-800/90 to-blue-900/90 border-2 border-white/20 rounded-2xl flex items-center justify-center shadow-lg shadow-white/10 backdrop-blur-xl">
                        <Database className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white drop-shadow-lg">
                          {currentDataset.name} Dataset
                        </h3>
                        <p className="text-slate-300/80 text-sm">{currentDataset.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl backdrop-blur-xl">
                      <Eye className="w-4 h-4 text-white/80" />
                      <span className="text-sm font-semibold text-white">
                        {currentDataset.totalRows?.toLocaleString()} records
                      </span>
                    </div>
                  </div>

                  {/* Data Table */}
                  {currentDataset.data && currentDataset.data.length > 0 ? (
                    <div className="overflow-x-auto bg-slate-800/30 rounded-xl border border-white/5 backdrop-blur-xl">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10">
                            {currentDataset.columns.slice(0, 4).map((column, index) => (
                              <th key={index} className="text-left py-4 px-4 text-white font-semibold bg-slate-700/50">
                                {column}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {currentDataset.data.slice(0, 10).map((row, index) => (
                            <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200">
                              {currentDataset.columns.slice(0, 4).map((column, colIndex) => (
                                <td key={colIndex} className="py-3 px-4 text-slate-300">
                                  <div className="max-w-48 truncate">
                                    {row[column] || '-'}
                                  </div>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-slate-800/30 rounded-xl border border-white/5 backdrop-blur-xl">
                      <Globe className="w-12 h-12 text-white/50 mx-auto mb-4" />
                      <div className="text-slate-300 font-medium">No data available</div>
                      <div className="text-slate-400 text-sm mt-1">Dataset could not be loaded</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Dataset Statistics */}
              <div className="space-y-6">
                <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Dataset Statistics</span>
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="text-slate-300 font-medium">Total Records:</span>
                      <span className="text-white font-bold text-lg">
                        {currentDataset.totalRows?.toLocaleString() || 0}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="text-slate-300 font-medium">Columns:</span>
                      <span className="text-white font-bold text-lg">
                        {currentDataset.columns?.length || 0}
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
                      <span className="text-slate-300 font-medium">Sample Size:</span>
                      <span className="text-white font-bold text-lg">
                        {currentDataset.data?.length || 0}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Column Information */}
                <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Data Columns</span>
                  </h4>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {currentDataset.columns?.map((column, index) => (
                      <div key={index} className="flex items-center justify-between py-2 px-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors duration-200">
                        <span className="text-slate-200 text-sm font-medium truncate">
                          {column}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          #{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Analysis Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/10 border-2 border-white/20 rounded-2xl flex items-center justify-center mr-4 backdrop-blur-xl">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white">Threat Analysis</h4>
              </div>
              <p className="text-slate-300/90 text-sm">
                AI-powered analysis of threat patterns and attack vectors from your cybersecurity datasets.
              </p>
            </div>

            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-800/60 border-2 border-blue-600/40 rounded-2xl flex items-center justify-center mr-4 backdrop-blur-xl">
                  <BarChart3 className="w-6 h-6 text-blue-100" />
                </div>
                <h4 className="text-lg font-bold text-white">Data Visualization</h4>
              </div>
              <p className="text-slate-300/90 text-sm">
                Interactive charts and graphs showing security trends and breach patterns from your data.
              </p>
            </div>

            <div className="bg-slate-900/60 border-2 border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-lg shadow-slate-900/50">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-800/60 border-2 border-indigo-600/40 rounded-2xl flex items-center justify-center mr-4 backdrop-blur-xl">
                  <Zap className="w-6 h-6 text-indigo-100" />
                </div>
                <h4 className="text-lg font-bold text-white">Predictive Models</h4>
              </div>
              <p className="text-slate-300/90 text-sm">
                Machine learning models trained on your data to predict future security threats and vulnerabilities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CSVAnalytics;
