import React from 'react';
import { 
  HomeIcon, 
  UsersIcon, 
  CalendarIcon, 
  MapPinIcon, 
  MessageCircleIcon, 
  CreditCardIcon,
  XIcon
} from 'lucide-react';

const Sidebar = ({ variant = 'collapsible', isOpen, onClose, activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: HomeIcon, label: 'Dashboard' },
    { id: 'members', icon: UsersIcon, label: 'Members' },
    { id: 'events', icon: CalendarIcon, label: 'Events' },
    { id: 'bookings', icon: MapPinIcon, label: 'Bookings' },
    { id: 'messages', icon: MessageCircleIcon, label: 'Messages' },
    { id: 'payments', icon: CreditCardIcon, label: 'Payments' }
  ];
  
  const baseClasses = 'bg-surface shadow-card h-full';
  const mobileClasses = 'lg:hidden fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 ease-in-out';
  const desktopClasses = 'hidden lg:block w-64';
  
  const sidebarClasses = variant === 'fixed' 
    ? `${baseClasses} ${desktopClasses}`
    : `${baseClasses} ${desktopClasses}`;
    
  const mobileSidebarClasses = `${baseClasses} ${mobileClasses} ${
    isOpen ? 'translate-x-0' : '-translate-x-full'
  }`;
  
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-md-custom border-b border-gray-200 lg:hidden">
        <h2 className="heading">Menu</h2>
        <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
          <XIcon className="w-6 h-6" />
        </button>
      </div>
      
      <nav className="flex-1 p-md-custom space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                if (window.innerWidth < 1024) onClose();
              }}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md-custom text-left transition-colors ${
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-muted hover:bg-gray-100 hover:text-text'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="body">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
  
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={sidebarClasses}>
        <SidebarContent />
      </aside>
      
      {/* Mobile Sidebar */}
      <aside className={mobileSidebarClasses}>
        <SidebarContent />
      </aside>
      
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
    </>
  );
};

export default Sidebar;