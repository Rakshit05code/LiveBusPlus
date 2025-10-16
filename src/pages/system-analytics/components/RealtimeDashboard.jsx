import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RealtimeDashboard = ({ systemHealth, alerts, onAlertAction }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [refreshInterval, setRefreshInterval] = useState(30);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getHealthColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-primary';
      case 'warning': return 'text-warning';
      case 'critical': return 'text-destructive';
      default: return 'text-text-secondary';
    }
  };

  const getHealthIcon = (status) => {
    switch (status) {
      case 'excellent': return 'CheckCircle';
      case 'good': return 'Circle';
      case 'warning': return 'AlertTriangle';
      case 'critical': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getAlertSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'high': return 'bg-warning/10 text-warning border-warning/20';
      case 'medium': return 'bg-primary/10 text-primary border-primary/20';
      case 'low': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted text-text-secondary border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* System Status Header */}
      <div className="bg-card border border-border rounded-brand-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-transit-green rounded-full pulse-live"></div>
            <h3 className="font-heading text-lg text-foreground">System Status</h3>
            <span className="text-sm text-text-secondary">
              Last updated: {currentTime?.toLocaleTimeString()}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <select 
              value={refreshInterval}
              onChange={(e) => setRefreshInterval(Number(e?.target?.value))}
              className="px-3 py-1 border border-border rounded-brand-md text-sm bg-background"
            >
              <option value={10}>10s</option>
              <option value={30}>30s</option>
              <option value={60}>1m</option>
              <option value={300}>5m</option>
            </select>
            <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left" iconSize={14}>
              Refresh
            </Button>
          </div>
        </div>

        {/* Health Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {systemHealth?.map((indicator) => (
            <div key={indicator?.id} className="bg-muted/30 rounded-brand-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getHealthIcon(indicator?.status)} 
                    size={20} 
                    className={getHealthColor(indicator?.status)}
                  />
                  <span className="font-medium text-foreground">{indicator?.name}</span>
                </div>
                <span className={`text-sm font-medium ${getHealthColor(indicator?.status)}`}>
                  {indicator?.value}
                </span>
              </div>
              
              <div className="w-full bg-border rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    indicator?.status === 'excellent' ? 'bg-success' :
                    indicator?.status === 'good' ? 'bg-primary' :
                    indicator?.status === 'warning' ? 'bg-warning' : 'bg-destructive'
                  }`}
                  style={{ width: `${indicator?.percentage}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <span>{indicator?.description}</span>
                <span>{indicator?.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Active Alerts */}
      <div className="bg-card border border-border rounded-brand-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={20} className="text-foreground" />
            <h3 className="font-heading text-lg text-foreground">Active Alerts</h3>
            <span className="px-2 py-1 bg-destructive/10 text-destructive rounded-full text-xs font-medium">
              {alerts?.filter(a => a?.status === 'active')?.length}
            </span>
          </div>
          
          <Button variant="outline" size="sm" iconName="Settings" iconPosition="left" iconSize={14}>
            Alert Settings
          </Button>
        </div>

        <div className="space-y-3">
          {alerts?.length > 0 ? (
            alerts?.map((alert) => (
              <div key={alert?.id} className={`border rounded-brand-lg p-4 ${getAlertSeverityColor(alert?.severity)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="AlertTriangle" size={16} />
                      <span className="font-medium">{alert?.title}</span>
                      <span className="px-2 py-0.5 bg-background/50 rounded text-xs font-medium">
                        {alert?.severity?.toUpperCase()}
                      </span>
                    </div>
                    
                    <p className="text-sm mb-2">{alert?.description}</p>
                    
                    <div className="flex items-center space-x-4 text-xs">
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{alert?.timestamp}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} />
                        <span>{alert?.location}</span>
                      </div>
                      {alert?.affectedRoutes && (
                        <div className="flex items-center space-x-1">
                          <Icon name="Route" size={12} />
                          <span>Routes: {alert?.affectedRoutes?.join(', ')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      iconName="Eye" 
                      iconPosition="left" 
                      iconSize={14}
                      onClick={() => onAlertAction(alert?.id, 'view')}
                    >
                      View
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      iconName="Check" 
                      iconPosition="left" 
                      iconSize={14}
                      onClick={() => onAlertAction(alert?.id, 'resolve')}
                    >
                      Resolve
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
              <h4 className="font-medium text-foreground mb-2">All Clear</h4>
              <p className="text-sm text-text-secondary">No active alerts. System is running smoothly.</p>
            </div>
          )}
        </div>
      </div>
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-brand-lg p-6">
        <h3 className="font-heading text-lg text-foreground mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2" 
            iconName="Zap" 
            iconSize={24}
          >
            <span className="font-medium">Emergency Stop</span>
            <span className="text-xs text-text-secondary">All Routes</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2" 
            iconName="Radio" 
            iconSize={24}
          >
            <span className="font-medium">Broadcast Alert</span>
            <span className="text-xs text-text-secondary">System Wide</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2" 
            iconName="RotateCcw" 
            iconSize={24}
          >
            <span className="font-medium">Route Backup</span>
            <span className="text-xs text-text-secondary">Alternative Routes</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex-col space-y-2" 
            iconName="Phone" 
            iconSize={24}
          >
            <span className="font-medium">Emergency Contact</span>
            <span className="text-xs text-text-secondary">Control Center</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RealtimeDashboard;