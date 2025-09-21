import React, { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/features/Dashboard';
import MemberManagement from './components/features/MemberManagement';
import EventScheduling from './components/features/EventScheduling';
import FacilityBooking from './components/features/FacilityBooking';
import MessageHub from './components/features/MessageHub';
import PaymentManagement from './components/features/PaymentManagement';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'members':
        return <MemberManagement />;
      case 'events':
        return <EventScheduling />;
      case 'bookings':
        return <FacilityBooking />;
      case 'messages':
        return <MessageHub />;
      case 'payments':
        return <PaymentManagement />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <div className="min-h-screen bg-bg">
      <Header 
        variant="sticky" 
        onMenuClick={() => setSidebarOpen(true)}
        currentUser="Club Admin"
      />
      
      <div className="flex">
        <Sidebar 
          variant="collapsible"
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <main className="flex-1 p-lg-custom lg:pl-0">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;