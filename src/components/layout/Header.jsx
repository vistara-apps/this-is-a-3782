import React from 'react';
import { MenuIcon, BellIcon, UserIcon } from 'lucide-react';
import Button from '../ui/Button';

const Header = ({ variant = 'default', onMenuClick, currentUser = 'Admin' }) => {
  const baseClasses = 'bg-surface shadow-sm border-b border-gray-200';
  const stickyClasses = variant === 'sticky' ? 'sticky top-0 z-50' : '';
  
  return (
    <header className={`${baseClasses} ${stickyClasses}`}>
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          {/* Left side */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
            <div className="flex items-center">
              <h1 className="display text-primary">ClubConnect</h1>
            </div>
          </div>
          
          {/* Right side */}
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-md hover:bg-gray-100 relative">
              <BellIcon className="w-6 h-6 text-muted" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center space-x-2">
              <UserIcon className="w-8 h-8 text-muted" />
              <span className="hidden sm:block body">{currentUser}</span>
            </div>
            
            <Button variant="secondary" size="sm">
              Settings
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;