import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle, className = '' }) => {
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [liveStats, setLiveStats] = useState({
    activeBuses: 127,
    onTimePercentage: 94,
    activeUsers: 2847
  });
  const location = useLocation();

  useEffect(() => {
    // Simulate live stats updates
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        activeBuses: prev?.activeBuses + Math.floor(Math.random() * 3) - 1,
        onTimePercentage: Math.max(90, Math.min(98, prev?.onTimePercentage + (Math.random() - 0.5) * 2)),
        activeUsers: prev?.activeUsers + Math.floor(Math.random() * 20) - 10
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const navigationSections = [
    {
      title: 'Transit Operations',
      items: [
        {
          path: '/live-transit-map',
          label: 'Live Transit Map',
          icon: 'Map',
          description: 'Real-time bus tracking',
          badge: 'LIVE'
        },
        {
          path: '/route-planner',
          label: 'Route Planner',
          icon: 'Route',
          description: 'Plan your journey',
          submenu: [
            { path: '/route-planner/quick', label: 'Quick Plan', icon: 'Zap' },
            { path: '/route-planner/advanced', label: 'Advanced Options', icon: 'Settings' },
            { path: '/route-planner/favorites', label: 'Saved Routes', icon: 'Heart' }
          ]
        }
      ]
    },
    {
      title: 'User Dashboards',
      items: [
        {
          path: '/conductor-dashboard',
          label: 'Conductor Dashboard',
          icon: 'Users',
          description: 'Operator controls',
          badge: `${liveStats?.activeBuses}`
        },
        {
          path: '/passenger-hub',
          label: 'Passenger Hub',
          icon: 'MessageSquare',
          description: 'Community & updates'
        }
      ]
    },
    {
      title: 'Analytics & Community',
      items: [
        {
          path: '/system-analytics',
          label: 'System Analytics',
          icon: 'BarChart3',
          description: 'Performance insights',
          submenu: [
            { path: '/system-analytics/overview', label: 'Overview', icon: 'Eye' },
            { path: '/system-analytics/routes', label: 'Route Performance', icon: 'TrendingUp' },
            { path: '/system-analytics/passengers', label: 'Passenger Insights', icon: 'Users' }
          ]
        },
        {
          path: '/community-center',
          label: 'Community Center',
          icon: 'Heart',
          description: 'Connect & share'
        }
      ]
    }
  ];

  const isActivePath = (path) => location?.pathname === path || location?.pathname?.startsWith(path + '/');

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const toggleSubmenu = (itemPath) => {
    setActiveSubmenu(activeSubmenu === itemPath ? null : itemPath);
  };

  const LiveStatsCard = () => (
    <div className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-brand-lg border border-primary/10">
      <div className="flex items-center space-x-2 mb-3">
        <div className="w-2 h-2 bg-transit-green rounded-full pulse-live"></div>
        <span className="font-mono text-xs text-text-secondary font-medium">SYSTEM STATUS</span>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-secondary">Active Buses</span>
          <span className="font-mono font-medium text-primary">{liveStats?.activeBuses}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-secondary">On Time</span>
          <span className="font-mono font-medium text-success">{liveStats?.onTimePercentage?.toFixed(1)}%</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-text-secondary">Active Users</span>
          <span className="font-mono font-medium text-secondary">{liveStats?.activeUsers?.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );

  return (
    <aside 
      className={`fixed left-0 top-16 bottom-0 z-sidebar bg-background border-r border-border transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-72'
      } ${className}`}
    >
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div>
              <h2 className="font-heading text-lg text-foreground">Navigation</h2>
              <p className="text-sm text-text-secondary">Transit Control Center</p>
            </div>
          )}
          {onToggle && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="touch-optimized"
            >
              <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={20} />
            </Button>
          )}
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {!isCollapsed && <LiveStatsCard />}
          
          {navigationSections?.map((section, sectionIndex) => (
            <div key={sectionIndex} className="space-y-2">
              {!isCollapsed && (
                <h3 className="font-medium text-sm text-text-secondary uppercase tracking-wide px-2">
                  {section?.title}
                </h3>
              )}
              
              <nav className="space-y-1">
                {section?.items?.map((item) => (
                  <div key={item?.path}>
                    <button
                      onClick={() => {
                        if (item?.submenu) {
                          toggleSubmenu(item?.path);
                        } else {
                          handleNavigation(item?.path);
                        }
                      }}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-brand-md transition-all duration-200 touch-target group ${
                        isActivePath(item?.path)
                          ? 'bg-primary text-primary-foreground shadow-subtle'
                          : 'text-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <div className="flex-shrink-0">
                        <Icon 
                          name={item?.icon} 
                          size={20} 
                          className={isActivePath(item?.path) ? 'text-primary-foreground' : 'text-text-secondary group-hover:text-foreground'}
                        />
                      </div>
                      
                      {!isCollapsed && (
                        <>
                          <div className="flex-1 text-left">
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-sm">{item?.label}</span>
                              {item?.badge && (
                                <span className={`px-2 py-0.5 text-xs font-mono rounded-full ${
                                  item?.badge === 'LIVE' ?'bg-transit-green/10 text-transit-green pulse-live' :'bg-muted text-text-secondary'
                                }`}>
                                  {item?.badge}
                                </span>
                              )}
                            </div>
                            {item?.description && (
                              <p className="text-xs text-text-secondary mt-0.5">{item?.description}</p>
                            )}
                          </div>
                          
                          {item?.submenu && (
                            <Icon 
                              name="ChevronDown" 
                              size={16} 
                              className={`transition-transform duration-200 ${
                                activeSubmenu === item?.path ? 'rotate-180' : ''
                              }`}
                            />
                          )}
                        </>
                      )}
                    </button>
                    
                    {/* Submenu */}
                    {item?.submenu && !isCollapsed && activeSubmenu === item?.path && (
                      <div className="ml-6 mt-1 space-y-1 border-l-2 border-border pl-4">
                        {item?.submenu?.map((subItem) => (
                          <button
                            key={subItem?.path}
                            onClick={() => handleNavigation(subItem?.path)}
                            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-brand-md transition-colors touch-target ${
                              isActivePath(subItem?.path)
                                ? 'bg-primary/10 text-primary' :'text-text-secondary hover:bg-muted hover:text-foreground'
                            }`}
                          >
                            <Icon name={subItem?.icon} size={16} />
                            <span className="text-sm">{subItem?.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-border">
          {!isCollapsed ? (
            <div className="space-y-2">
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                iconName="Settings"
                iconPosition="left"
                iconSize={16}
                className="justify-start touch-optimized"
              >
                Settings
              </Button>
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                iconName="HelpCircle"
                iconPosition="left"
                iconSize={16}
                className="justify-start touch-optimized"
              >
                Help & Support
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              <Button
                variant="ghost"
                size="icon"
                className="w-full touch-optimized"
              >
                <Icon name="Settings" size={20} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-full touch-optimized"
              >
                <Icon name="HelpCircle" size={20} />
              </Button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;