import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveTrafficAlert = ({ alerts }) => {
  if (!alerts || alerts?.length === 0) return null;

  const getAlertIcon = (type) => {
    switch (type) {
      case 'delay': return 'Clock';
      case 'disruption': return 'AlertTriangle';
      case 'weather': return 'Cloud';
      case 'construction': return 'Construction';
      default: return 'Info';
    }
  };

  const getAlertColor = (severity) => {
    switch (severity) {
      case 'high': return 'border-destructive bg-destructive/5 text-destructive';
      case 'medium': return 'border-warning bg-warning/5 text-warning';
      case 'low': return 'border-primary bg-primary/5 text-primary';
      default: return 'border-border bg-muted text-text-secondary';
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Icon name="AlertCircle" size={16} className="text-warning" />
        <h3 className="font-medium text-foreground">Live Traffic & Service Alerts</h3>
        <div className="w-2 h-2 bg-warning rounded-full pulse-live"></div>
      </div>
      {alerts?.map((alert, index) => (
        <div 
          key={index}
          className={`border rounded-brand-md p-4 ${getAlertColor(alert?.severity)}`}
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-0.5">
              <Icon name={getAlertIcon(alert?.type)} size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-sm">{alert?.title}</h4>
                <span className="text-xs opacity-75">{alert?.time}</span>
              </div>
              <p className="text-sm opacity-90 mb-2">{alert?.description}</p>
              {alert?.affectedRoutes && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {alert?.affectedRoutes?.map((route, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 bg-background/50 rounded text-xs font-mono"
                    >
                      {route}
                    </span>
                  ))}
                </div>
              )}
              {alert?.alternativeAction && (
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={12}
                  className="mt-2"
                >
                  {alert?.alternativeAction}
                </Button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LiveTrafficAlert;