import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

const AppLayout = ({ children, showSidebar = true }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950">
      {/* Top Navigation */}
      <TopNavbar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        showSidebarToggle={showSidebar}
      />
      
      <div className="flex">
        {/* Sidebar */}
        {showSidebar && (
          <Sidebar isOpen={sidebarOpen} />
        )}
        
        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${
          showSidebar 
            ? sidebarOpen 
              ? 'ml-64' 
              : 'ml-16'
            : 'ml-0'
        } mt-16 min-h-screen`}>
          <div className="relative">
            {/* Ice Crystal Background Effects for Main Content */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-slate-300/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
