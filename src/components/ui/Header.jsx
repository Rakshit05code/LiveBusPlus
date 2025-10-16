import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ isCollapsed, onToggleSidebar }) => {
  const location = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Enhanced navigation items with Indian context
  const navigationItems = [
    {
      label: 'Live Transit Map',
      path: '/live-transit-map',
      icon: 'Map',
      description: 'Real-time bus tracking'
    },
    {
      label: 'Route Planner',
      path: '/route-planner', 
      icon: 'Route',
      description: 'Plan your journey with AI'
    },
    {
      label: 'System Analytics',
      path: '/system-analytics',
      icon: 'BarChart3',
      description: 'Transit performance insights'
    },
    {
      label: 'Conductor Dashboard',
      path: '/conductor-dashboard',
      icon: 'UserCheck',
      description: 'Bus staff management'
    }
  ];

  const getCurrentPageName = () => {
    const currentItem = navigationItems?.find(item => item?.path === location?.pathname);
    return currentItem?.label || 'LiveBus+ Smart Transit';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* Sidebar Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="lg:hidden"
            iconName="Menu"
            iconSize={20}
            aria-label="Toggle navigation menu"
          />

          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-brand-md flex items-center justify-center">
              <Icon name="Bus" size={20} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display text-xl text-foreground">LiveBus+</h1>
              <p className="text-xs text-text-secondary hidden md:block">Smart Transit System</p>
            </div>
          </div>

          {/* Current Page Indicator (Mobile) */}
          <div className="block sm:hidden">
            <h2 className="font-medium text-sm text-foreground">{getCurrentPageName()}</h2>
          </div>
        </div>

        {/* Center Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <Link
                key={item?.path}
                to={item?.path}
                className={`relative px-4 py-2 rounded-brand-md text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'text-text-secondary hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={item?.icon} 
                    size={16} 
                    className={isActive ? 'text-white' : 'text-text-secondary group-hover:text-foreground'} 
                  />
                  <span>{item?.label}</span>
                </div>
                
                {/* Tooltip */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-2 py-1 bg-foreground text-background text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                  {item?.description}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-foreground"></div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* System Status */}
          <div className="hidden md:flex items-center space-x-2 bg-success/10 text-success px-3 py-1.5 rounded-brand-md border border-success/20">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs font-medium">System Online</span>
          </div>

          {/* AI Assistant Indicator */}
          <div className="hidden sm:flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1.5 rounded-brand-md border border-primary/20">
            <Icon name="Bot" size={14} />
            <span className="text-xs font-medium">AI Ready</span>
          </div>

          {/* Emergency Button */}
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex border-destructive/20 text-destructive hover:bg-destructive hover:text-white"
            iconName="AlertTriangle"
            iconSize={14}
          >
            Emergency
          </Button>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden"
            iconName={showMobileMenu ? "X" : "MoreVertical"}
            iconSize={20}
            aria-label="More options"
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="lg:hidden bg-background border-t border-border shadow-lg">
          <nav className="px-4 py-3 space-y-1">
            {navigationItems?.map((item) => {
              const isActive = location?.pathname === item?.path;
              return (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setShowMobileMenu(false)}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-brand-md text-sm transition-colors ${
                    isActive
                      ? 'bg-primary text-white' :'text-text-secondary hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={16} />
                  <div>
                    <div className="font-medium">{item?.label}</div>
                    <div className="text-xs opacity-70">{item?.description}</div>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Actions */}
          <div className="px-4 py-3 border-t border-border space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-success">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">System Online</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-primary/20 text-primary"
                iconName="Bot"
                iconSize={14}
              >
                AI Chat
              </Button>
            </div>
            <Button
              variant="destructive"
              size="sm"
              className="w-full"
              iconName="AlertTriangle"
              iconSize={14}
            >
              Emergency Alert
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;