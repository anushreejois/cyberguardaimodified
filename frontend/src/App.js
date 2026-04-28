import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Import Layout
import AppLayout from './components/common/Layout/AppLayout.jsx';

// Import pages
import HomePage from './pages/Home/HomePage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import AboutPage from './pages/About/AboutPage';
import ThemeTester from './pages/ThemeTester';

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

// Import blockchain component
import BlockchainConnector from './components/blockchain/BlockchainConnector';
import PortScannerPage from './pages/Network/PortScannerPage';

// Import Network Pages
import NetworkAlertsPage from './pages/Network/NetworkAlertsPage';
import ConnectionMonitorPage from './pages/Network/ConnectionMonitorPage';
import BandwidthMonitorPage from './pages/Network/BandwidthMonitorPage';

// Import Analytics Dashboard (Phase 1)
import AnalyticsDashboardPage from './pages/Analytics/AnalyticsDashboardPage';

// Import Security Reports (AI & Analytics Section)
import SecurityReportsPage from './pages/Security/SecurityReportsPage';

// Import Incident Response (AI & Analytics Section)
import IncidentResponsePage from './pages/Security/IncidentResponsePage';

import Users from './pages/Settings/Users';
import SystemConfig from './pages/Settings/SystemConfig';

// 🚨 Enhanced 404 Component - Arctic Forest Theme
const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#020d0a] selection:bg-[#4ade80] selection:text-[#020d0a]">
    <div className="text-center p-12 max-w-lg mx-4 bg-[#051a14] border border-[#0f2922] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
      {/* Background Warning Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-[#ff003c]" />
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <span className="text-9xl font-black">!</span>
      </div>

      <div className="mb-8 relative z-10">
        <h1 className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#ff003c] to-[#ff1a4d] drop-shadow-[0_0_15px_rgba(255,0,60,0.3)]">
          404
        </h1>
      </div>
      <h2 className="text-2xl font-black text-[#f0fdf4] uppercase tracking-tighter mb-4 italic">
        <span className="text-[#ff003c] not-italic">Fatal Error:</span> Sector Not Found
      </h2>
      <p className="text-[#648a7e] text-[10px] font-black uppercase tracking-widest leading-relaxed mb-10">
        The requested intelligence matrix does not exist or your operational clearance level is insufficient to access this node.
      </p>
      <a 
        href="/dashboard" 
        className="inline-flex items-center px-8 py-3.5 bg-transparent border border-[#0f2922] hover:border-[#2dd4bf]/40 text-[#648a7e] hover:text-[#2dd4bf] font-black uppercase text-[10px] tracking-widest rounded-xl transition-all hover:-translate-y-1"
      >
        <span className="mr-2">⎋</span>
        Abort to Command Center
      </a>
    </div>
  </div>
);

// 🛠️ Wrapper Helper: Injects the Sidebar/Navbar Layout automatically
const withLayout = (Component) => (
  <AppLayout>
    <Component />
  </AppLayout>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#020d0a] text-[#f0fdf4] font-sans selection:bg-[#4ade80] selection:text-[#020d0a]">
        <Routes>
          
          {/* ==========================================
              🔓 PUBLIC ROUTES (No Sidebar/Navbar)
          ========================================== */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/theme-test" element={<ThemeTester />} />


          {/* ==========================================
              🔐 PROTECTED ROUTES (Wrapped in AppLayout)
          ========================================== */}
          
          {/* Core Dashboard */}
          <Route path="/dashboard" element={withLayout(DashboardPage)} />
          
          {/* 🛡️ Security Suite Routes */}
          <Route path="/monitoring" element={withLayout(MonitoringPage)} />
          <Route path="/firewall" element={withLayout(FirewallPage)} />
          <Route path="/analytics" element={withLayout(AdvancedAnalyticsPage)} />
          <Route path="/intelligence" element={withLayout(ThreatIntelligenceHub)} />
          
          {/* 🤖 AI & Analytics Section */}
          <Route path="/ai-assistant" element={withLayout(AssistantPage)} />
          <Route path="/security-reports" element={withLayout(SecurityReportsPage)} />
          <Route path="/incident-response" element={withLayout(IncidentResponsePage)} />
          <Route path="/analytics-dashboard" element={withLayout(AnalyticsDashboardPage)} />
          <Route path="/dashboard/analytics" element={withLayout(AnalyticsDashboardPage)} />
          <Route path="/security/analytics-dashboard" element={withLayout(AnalyticsDashboardPage)} />
          
          {/* 🔍 Scanner & Monitoring Routes */}
          <Route path="/url-checker" element={withLayout(URLCheckerPage)} />
          <Route path="/web-scanner" element={withLayout(WebScannerPage)} />
          <Route path="/network-monitor" element={withLayout(NetworkMonitorPage)} />
          
          {/* ✨ Security Scanner Standalone Routes */}
          {/* Note: The components themselves have the NordicLayout/Headers now, so no extra wrappers needed */}
          <Route path="/malware" element={withLayout(MalwareDetection)} />
          <Route path="/malware-detection" element={withLayout(MalwareDetection)} />
          <Route path="/vulnerability" element={withLayout(VulnerabilityScanner)} />
          <Route path="/vulnerability-scanner" element={withLayout(VulnerabilityScanner)} />
          <Route path="/vulnerability-assessment" element={withLayout(VulnerabilityScanner)} />
          
          {/* 🔗 Blockchain Routes */}
          <Route path="/blockchain" element={withLayout(BlockchainConnector)} />
          <Route path="/blockchain/connect" element={withLayout(BlockchainConnector)} />
          <Route path="/blockchain/wallet" element={withLayout(BlockchainConnector)} />
          <Route path="/wallet" element={withLayout(BlockchainConnector)} />
          
          {/* 🛡️ Alternative Security Routes */}
          <Route path="/security/monitoring" element={withLayout(MonitoringPage)} />
          <Route path="/security/firewall" element={withLayout(FirewallPage)} />
          <Route path="/security/analytics" element={withLayout(AdvancedAnalyticsPage)} />
          <Route path="/security/intelligence" element={withLayout(ThreatIntelligenceHub)} />
          <Route path="/security/malware" element={withLayout(MalwareDetection)} />
          <Route path="/security/vulnerability" element={withLayout(VulnerabilityScanner)} />
          <Route path="/security/blockchain" element={withLayout(BlockchainConnector)} />
          <Route path="/security/reports" element={withLayout(SecurityReportsPage)} />
          <Route path="/security/incidents" element={withLayout(IncidentResponsePage)} />
          
          {/* 🔍 Scanner Alternative Routes */}
          <Route path="/scanner/url" element={withLayout(URLCheckerPage)} />
          <Route path="/scanner/web" element={withLayout(WebScannerPage)} />
          <Route path="/scanner/malware" element={withLayout(MalwareDetection)} />
          <Route path="/scanner/vulnerability" element={withLayout(VulnerabilityScanner)} />
          <Route path="/network/monitor" element={withLayout(NetworkMonitorPage)} />
          
          {/* ✅ Complete Network Monitor Routes */}
          <Route path="/ports" element={withLayout(PortScannerPage)} />
          <Route path="/network/port-scanner" element={withLayout(PortScannerPage)} />
          <Route path="/network/alerts" element={withLayout(NetworkAlertsPage)} />
          <Route path="/network/connections" element={withLayout(ConnectionMonitorPage)} />
          <Route path="/network/bandwidth" element={withLayout(BandwidthMonitorPage)} />
          
          {/* 🔍 Connection Monitor Alternative Routes */}
          <Route path="/connections" element={withLayout(ConnectionMonitorPage)} />
          <Route path="/connection-monitor" element={withLayout(ConnectionMonitorPage)} />
          <Route path="/network-connections" element={withLayout(ConnectionMonitorPage)} />
          
          {/* 📊 Bandwidth Monitor Alternative Routes */}
          <Route path="/bandwidth" element={withLayout(BandwidthMonitorPage)} />
          <Route path="/bandwidth-monitor" element={withLayout(BandwidthMonitorPage)} />
          <Route path="/bandwidth-analysis" element={withLayout(BandwidthMonitorPage)} />
          <Route path="/network-bandwidth" element={withLayout(BandwidthMonitorPage)} />
          
          {/* 🤖 Settings Alternative Routes */}
          <Route path="/ai/assistant" element={withLayout(AssistantPage)} />
          <Route path="/settings/users" element={withLayout(Users)} />
          <Route path="/settings/config" element={withLayout(SystemConfig)} />
          
          {/* 🚫 Enhanced 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;