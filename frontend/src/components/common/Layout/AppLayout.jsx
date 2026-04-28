import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

const AppLayout = ({ children, showSidebar = true }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#020d0a] text-[#f0fdf4] font-sans selection:bg-[#4ade80] selection:text-[#020d0a] overflow-x-hidden">
      
      {/* 🧭 Top Command Bar */}
      <TopNavbar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        showSidebarToggle={showSidebar}
      />
      
      <div className="flex pt-16 h-screen">
        {/* 🗂️ Persistent Navigation Matrix */}
        {showSidebar && (
          <Sidebar isOpen={sidebarOpen} />
        )}
        
        {/* 💻 Primary Operations Window */}
        <main 
          className={`flex-1 transition-all duration-300 h-full overflow-y-auto ${
            showSidebar ? (sidebarOpen ? 'ml-64' : 'ml-20') : 'ml-0'
          }`}
        >
          {/* Subtle Global HUD Grid */}
          <div className="fixed inset-0 opacity-[0.02] pointer-events-none z-0" 
               style={{ backgroundImage: 'radial-gradient(#4ade80 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          
          <div className="relative z-10 p-6 min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;