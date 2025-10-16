import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SystemStatus = ({ 
  isCollapsed = false, 
  onToggleCollapse,
  systemData = {} 
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [connectionStatus, setConnectionStatus] = useState('connected');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Simulate connection status changes
    const connectionTimer = setInterval(() => {
      const statuses = ['connected', 'connecting', 'connected', 'connected'];
      setConnectionStatus(statuses?.[Math.floor(Math.random() * statuses?.length)]);
    }, 10000);

    return () => {
      clearInterval(timer);
      clearInterval(connectionTimer);
    };
  }, []);

  const statusItems = [
    {
      label: 'Active Buses',
      value: systemData?.activeBuses || 127,
      icon: 'Bus',
      color: 'text-primary',
      trend: '+3'
    },
    {
      label: 'On-Time Performance',
      value: `${(systemData?.onTimePercentage || 94.2)?.toFixed(1)}%`,
      icon: 'Clock',
      color: 'text-success',
      trend: '+1.2%'
    },
    {
      label: 'Active Routes',
      value: systemData?.activeRoutes || 24,
      icon: 'Route',
      color: 'text-secondary',
      trend: '0'
    },
    {
      label: 'System Load',
      value: `${systemData?.systemLoad || 78}%`,
      icon: 'Activity',
      color: systemData?.systemLoad > 85 ? 'text-warning' : 'text-success',
      trend: '-2%'
    }
  ];

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-success';
      case 'connecting': return 'text-warning';
      case 'disconnected': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getConnectionStatusBg = () => {
    switch (connectionStatus) {
      case 'connected': return 'bg-success/10';
      case 'connecting': return 'bg-warning/10';
      case 'disconnected': return 'bg-destructive/10';
      default: return 'bg-muted';
    }
  };

  return (
    <div className={`absolute bottom-4 left-4 z-10 bg-background border border-border rounded-brand-lg shadow-elevation transition-all duration-300 ${
      isCollapsed ? 'w-12' : 'w-80'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-success pulse-live' : 
              connectionStatus === 'connecting' ? 'bg-warning pulse-live' : 'bg-destructive'
            }`}></div>
            <div>
              <h3 className="font-medium text-foreground">System Status</h3>
              <p className="text-xs text-text-secondary">
                Last updated: {currentTime?.toLocaleTimeString()}
              </p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="touch-optimized"
        >
          <Icon name={isCollapsed ? "ChevronUp" : "ChevronDown"} size={20} />
        </Button>
      </div>
      {!isCollapsed && (
        <div className="p-4 space-y-4">
          {/* Connection Status */}
          <div className={`flex items-center justify-between p-3 rounded-brand-md ${getConnectionStatusBg()}`}>
            <div className="flex items-center space-x-2">
              <Icon 
                name={connectionStatus === 'connected' ? 'Wifi' : connectionStatus === 'connecting' ? 'Loader' : 'WifiOff'} 
                size={16} 
                className={`${getConnectionStatusColor()} ${connectionStatus === 'connecting' ? 'animate-spin' : ''}`}
              />
              <span className={`text-sm font-medium ${getConnectionStatusColor()}`}>
                {connectionStatus === 'connected' ? 'Connected' : 
                 connectionStatus === 'connecting' ? 'Connecting...' : 'Disconnected'}
              </span>
            </div>
            {connectionStatus === 'connected' && (
              <span className="text-xs text-success">Real-time</span>
            )}
          </div>

          {/* Status Grid */}
          <div className="grid grid-cols-2 gap-3">
            {statusItems?.map((item, index) => (
              <div key={index} className="p-3 bg-muted/50 rounded-brand-md">
                <div className="flex items-center justify-between mb-2">
                  <Icon name={item?.icon} size={16} className={item?.color} />
                  {item?.trend !== '0' && (
                    <span className={`text-xs font-mono ${
                      item?.trend?.startsWith('+') ? 'text-success' : 'text-destructive'
                    }`}>
                      {item?.trend}
                    </span>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-lg font-mono font-medium text-foreground">
                    {item?.value}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {item?.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
              iconSize={14}
              className="flex-1"
            >
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Settings"
              iconPosition="left"
              iconSize={14}
              className="flex-1"
            >
              Settings
            </Button>
          </div>

          {/* System Alerts */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Recent Alerts</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              <div className="flex items-start space-x-2 p-2 bg-warning/10 rounded-brand-sm">
                <Icon name="AlertTriangle" size={14} className="text-warning mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-foreground">Route 15 experiencing delays</p>
                  <p className="text-xs text-text-secondary">2 min ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-2 p-2 bg-success/10 rounded-brand-sm">
                <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-foreground">Route 8 back to normal schedule</p>
                  <p className="text-xs text-text-secondary">5 min ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemStatus;