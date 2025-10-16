import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyAlerts = ({ onEmergencyReport }) => {
  const [activeAlert, setActiveAlert] = useState(null);
  const [reportingIncident, setReportingIncident] = useState(false);

  const emergencyTypes = [
    { 
      id: 'medical', 
      name: 'Medical Emergency', 
      icon: 'Heart', 
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20',
      description: 'Passenger requires immediate medical attention'
    },
    { 
      id: 'security', 
      name: 'Security Issue', 
      icon: 'Shield', 
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      description: 'Safety or security concern on board'
    },
    { 
      id: 'mechanical', 
      name: 'Vehicle Issue', 
      icon: 'AlertTriangle', 
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20',
      description: 'Bus mechanical or technical problem'
    },
    { 
      id: 'passenger', 
      name: 'Passenger Assistance', 
      icon: 'Users', 
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      description: 'Passenger needs help or support'
    }
  ];

  const recentAlerts = [
    { 
      id: 1, 
      type: 'Passenger Assistance', 
      time: '1:45 PM', 
      status: 'resolved',
      description: 'Wheelchair accessibility request'
    },
    { 
      id: 2, 
      type: 'Security Issue', 
      time: '12:30 PM', 
      status: 'resolved',
      description: 'Disruptive passenger reported'
    }
  ];

  const handleEmergencyReport = (emergencyType) => {
    setReportingIncident(true);
    setActiveAlert(emergencyType);

    // Simulate emergency reporting process
    setTimeout(() => {
      const newAlert = {
        id: Date.now(),
        type: emergencyType?.name,
        time: new Date()?.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        status: 'active',
        description: emergencyType?.description,
        location: 'Route 42A - Market Square vicinity',
        busId: 'BUS-247'
      };

      onEmergencyReport(newAlert);
      setReportingIncident(false);
      setActiveAlert(null);
    }, 3000);
  };

  const handleQuickAssistance = () => {
    const assistanceRequest = {
      id: Date.now(),
      type: 'Quick Assistance',
      time: new Date()?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      status: 'active',
      description: 'General passenger assistance needed'
    };
    
    onEmergencyReport(assistanceRequest);
  };

  return (
    <div className="bg-card rounded-brand-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-foreground">Emergency & Alerts</h2>
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-text-secondary" />
          <span className="text-sm text-text-secondary">Safety First</span>
        </div>
      </div>
      {/* Quick Emergency Button */}
      <div className="mb-6">
        <Button
          variant="destructive"
          size="lg"
          onClick={() => handleEmergencyReport(emergencyTypes?.[0])}
          iconName="AlertCircle"
          iconPosition="left"
          iconSize={20}
          fullWidth
          className="touch-optimized h-16 text-lg font-medium"
          disabled={reportingIncident}
        >
          🚨 EMERGENCY ALERT
        </Button>
        <p className="text-xs text-text-secondary text-center mt-2">
          Immediate dispatch of emergency services
        </p>
      </div>
      {/* Emergency Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
        {emergencyTypes?.map((emergency) => (
          <button
            key={emergency?.id}
            onClick={() => handleEmergencyReport(emergency)}
            disabled={reportingIncident}
            className={`p-4 rounded-brand-md border transition-all duration-200 text-left touch-target hover:shadow-subtle ${emergency?.bgColor} ${emergency?.borderColor} ${
              reportingIncident ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'
            }`}
          >
            <div className="flex items-start space-x-3">
              <Icon name={emergency?.icon} size={20} className={emergency?.color} />
              <div className="flex-1">
                <h3 className="font-medium text-sm text-foreground mb-1">
                  {emergency?.name}
                </h3>
                <p className="text-xs text-text-secondary">
                  {emergency?.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Active Incident Reporting */}
      {reportingIncident && activeAlert && (
        <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-brand-md">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-3 h-3 bg-primary rounded-full pulse-live"></div>
            <h3 className="font-medium text-primary">Reporting Incident</h3>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name={activeAlert?.icon} size={16} className="text-primary" />
            <span className="text-sm text-foreground">{activeAlert?.name}</span>
          </div>
          <p className="text-xs text-text-secondary mt-2">
            Emergency services have been notified. Stay calm and follow safety protocols.
          </p>
        </div>
      )}
      {/* Quick Assistance */}
      <div className="mb-6">
        <h3 className="font-medium text-sm text-foreground mb-3">Quick Actions</h3>
        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleQuickAssistance}
            iconName="HelpCircle"
            iconPosition="left"
            iconSize={16}
            className="touch-optimized flex-1"
          >
            Request Assistance
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Phone"
            iconPosition="left"
            iconSize={16}
            className="touch-optimized flex-1"
          >
            Call Dispatch
          </Button>
        </div>
      </div>
      {/* Recent Alerts */}
      <div>
        <h3 className="font-medium text-sm text-foreground mb-3">Recent Alerts</h3>
        <div className="space-y-2">
          {recentAlerts?.length > 0 ? (
            recentAlerts?.map((alert) => (
              <div key={alert?.id} className="flex items-center justify-between p-3 bg-muted rounded-brand-md">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    alert?.status === 'resolved' ? 'bg-success' : 'bg-warning'
                  }`}></div>
                  <div>
                    <p className="font-medium text-sm text-foreground">{alert?.type}</p>
                    <p className="text-xs text-text-secondary">{alert?.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary">{alert?.time}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    alert?.status === 'resolved' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                  }`}>
                    {alert?.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-6">
              <Icon name="CheckCircle" size={32} className="text-success mx-auto mb-2" />
              <p className="text-sm text-text-secondary">No recent alerts</p>
              <p className="text-xs text-text-secondary">All systems operating normally</p>
            </div>
          )}
        </div>
      </div>
      {/* Emergency Contacts */}
      <div className="mt-6 p-3 bg-muted rounded-brand-md">
        <h4 className="font-medium text-xs text-foreground mb-2">Emergency Contacts</h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <span className="text-text-secondary">Dispatch:</span>
            <span className="font-mono ml-2 text-foreground">(555) 911-HELP</span>
          </div>
          <div>
            <span className="text-text-secondary">Medical:</span>
            <span className="font-mono ml-2 text-foreground">911</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyAlerts;
