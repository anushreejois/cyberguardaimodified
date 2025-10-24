import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import pages
import HomePage from './pages/Home/HomePage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import AboutPage from './pages/About/AboutPage';

// Import security pages
import MonitoringPage from './pages/Security/MonitoringPage';
import FirewallPage from './pages/Security/FirewallPage';
import AssistantPage from './pages/AI/AssistantPage';
import AdvancedAnalyticsPage from './pages/Security/AdvancedAnalyticsPage';
import ThreatIntelligenceHub from './pages/Security/ThreatIntelligenceHub';

// Import scanner pages
import URLCheckerPage from './pages/Scanner/URLCheckerPage';
import WebScannerPage from './pages/Scanner/WebScannerPage';
import NetworkMonitorPage from './pages/Network/NetworkMonitorPage';

// Import security components for standalone pages
import MalwareDetection from './components/security/MalwareDetection';
import VulnerabilityScanner from './components/security/VulnerabilityScanner';

// Enhanced 404 Component
const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-cyan-50 to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
    <div className="text-center p-8 max-w-md mx-4">
      <div className="mb-8">
        <h1 className="text-8xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text animate-pulse">
          404
        </h1>
      </div>
      <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
        🛡️ Security Zone Not Found
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-8">
        This area is either classified or doesn't exist in our CyberGuard network.
      </p>
      <a 
        href="/dashboard" 
        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
      >
        <span className="mr-2">🏠</span>
        Return to Command Center
      </a>
    </div>
  </div>
);

// Standalone Malware Detection Page
const MalwareDetectionPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg transition-colors duration-200"
          >
            ← Back
          </button>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2">
          🛡️ Security Scanner - Malware Detection
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Advanced threat detection and malware analysis powered by CSV data
        </p>
      </header>

      <MalwareDetection />
    </div>
  </div>
);

// Standalone Vulnerability Scanner Page
const VulnerabilityAssessmentPage = () => (
  <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 dark:from-slate-900 dark:via-emerald-900 dark:to-slate-900 p-6">
    <div className="max-w-7xl mx-auto">
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-4 py-2 bg-emerald-200 hover:bg-emerald-300 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-emerald-700 dark:text-emerald-300 rounded-lg transition-colors duration-200"
          >
            ← Back
          </button>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-3">
          🔍 Vulnerability Assessment Scanner
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Comprehensive CVE analysis and vulnerability management powered by your threat intelligence
        </p>
      </header>

      <VulnerabilityScanner />
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-all duration-300">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-slate-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
              <HomePage />
            </div>
          } />
          
          <Route path="/about" element={
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
              <AboutPage />
            </div>
          } />
          
          <Route path="/login" element={
            <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-blue-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700">
              <LoginPage />
            </div>
          } />
          
          <Route path="/register" element={
            <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-slate-100 dark:from-slate-700 dark:via-slate-800 dark:to-slate-900">
              <RegisterPage />
            </div>
          } />
          
          <Route path="/dashboard" element={
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
              <DashboardPage />
            </div>
          } />
          
          {/* 🛡️ Security Suite Routes */}
          <Route path="/monitoring" element={<MonitoringPage />} />
          <Route path="/firewall" element={<FirewallPage />} />
          <Route path="/analytics" element={<AdvancedAnalyticsPage />} />
          <Route path="/intelligence" element={<ThreatIntelligenceHub />} />
          
          {/* 🤖 AI Assistant Routes */}
          <Route path="/ai-assistant" element={<AssistantPage />} />
          
          {/* 🔍 Scanner & Monitoring Routes */}
          <Route path="/url-checker" element={<URLCheckerPage />} />
          <Route path="/web-scanner" element={<WebScannerPage />} />
          <Route path="/network-monitor" element={<NetworkMonitorPage />} />
          
          {/* ✨ NEW: SECURITY SCANNER STANDALONE ROUTES */}
          <Route path="/malware" element={<MalwareDetectionPage />} />
          <Route path="/malware-detection" element={<MalwareDetectionPage />} />
          <Route path="/vulnerability" element={<VulnerabilityAssessmentPage />} />
          <Route path="/vulnerability-scanner" element={<VulnerabilityAssessmentPage />} />
          <Route path="/vulnerability-assessment" element={<VulnerabilityAssessmentPage />} />
          
          {/* 🛡️ Alternative Security Routes */}
          <Route path="/security/monitoring" element={<MonitoringPage />} />
          <Route path="/security/firewall" element={<FirewallPage />} />
          <Route path="/security/analytics" element={<AdvancedAnalyticsPage />} />
          <Route path="/security/intelligence" element={<ThreatIntelligenceHub />} />
          <Route path="/security/malware" element={<MalwareDetectionPage />} />
          <Route path="/security/vulnerability" element={<VulnerabilityAssessmentPage />} />
          
          {/* 🔍 Scanner Alternative Routes */}
          <Route path="/scanner/url" element={<URLCheckerPage />} />
          <Route path="/scanner/web" element={<WebScannerPage />} />
          <Route path="/scanner/malware" element={<MalwareDetectionPage />} />
          <Route path="/scanner/vulnerability" element={<VulnerabilityAssessmentPage />} />
          <Route path="/network/monitor" element={<NetworkMonitorPage />} />
          
          {/* 🤖 AI Alternative Routes */}
          <Route path="/ai/assistant" element={<AssistantPage />} />
          
          {/* Enhanced 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
