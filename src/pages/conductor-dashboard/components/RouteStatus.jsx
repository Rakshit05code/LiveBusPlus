import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RouteStatus = ({ onRouteUpdate }) => {
  const [currentLocation, setCurrentLocation] = useState({
    lat: 40.7128,
    lng: -74.0060,
    address: "Approaching Market Square"
  });
  const [routeProgress, setRouteProgress] = useState(65);
  const [nextStops, setNextStops] = useState([
    { id: 1, name: "Market Square", eta: "2 min", distance: "0.3 mi", passengers: 8 },
    { id: 2, name: "University Gate", eta: "5 min", distance: "0.8 mi", passengers: 12 },
    { id: 3, name: "Central Hospital", eta: "8 min", distance: "1.2 mi", passengers: 5 },
    { id: 4, name: "Downtown Terminal", eta: "12 min", distance: "1.8 mi", passengers: 15 }
  ]);
  const [routeDeviations, setRouteDeviations] = useState([]);
  const [isOnSchedule, setIsOnSchedule] = useState(true);

  useEffect(() => {
    // Simulate real-time location updates
    const interval = setInterval(() => {
      setRouteProgress(prev => Math.min(100, prev + Math.random() * 2));
      
      // Update ETAs
      setNextStops(prev => prev?.map(stop => ({
        ...stop,
        eta: Math.max(1, parseInt(stop?.eta) - Math.floor(Math.random() * 0.5)) + " min"
      })));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleRouteDeviation = (reason) => {
    const deviation = {
      id: Date.now(),
      reason,
      time: new Date()?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      location: currentLocation?.address,
      estimatedDelay: Math.floor(Math.random() * 10) + 3
    };

    setRouteDeviations(prev => [deviation, ...prev?.slice(0, 2)]);
    setIsOnSchedule(false);
    onRouteUpdate(deviation);
  };

  const deviationReasons = [
    { id: 'traffic', name: 'Heavy Traffic', icon: 'Car' },
    { id: 'construction', name: 'Road Work', icon: 'Construction' },
    { id: 'accident', name: 'Accident', icon: 'AlertTriangle' },
    { id: 'weather', name: 'Weather', icon: 'Cloud' },
    { id: 'mechanical', name: 'Vehicle Issue', icon: 'Settings' },
    { id: 'other', name: 'Other', icon: 'MoreHorizontal' }
  ];

  return (
    <div className="bg-card rounded-brand-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-foreground">Route Status</h2>
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isOnSchedule ? 'bg-success' : 'bg-warning'} pulse-live`}></div>
          <span className="text-sm text-text-secondary">
            {isOnSchedule ? 'On Schedule' : 'Delayed'}
          </span>
        </div>
      </div>
      {/* Current Route Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-text-secondary">Route 42A Progress</span>
          <span className="font-mono font-medium text-foreground">{routeProgress?.toFixed(0)}%</span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden mb-2">
          <div 
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            style={{ width: `${routeProgress}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-xs text-text-secondary">
          <span>Downtown Terminal</span>
          <span>Current: {currentLocation?.address}</span>
          <span>Airport Hub</span>
        </div>
      </div>
      {/* Current Location */}
      <div className="mb-6 p-4 bg-muted rounded-brand-md">
        <div className="flex items-center space-x-3 mb-3">
          <Icon name="MapPin" size={20} className="text-primary" />
          <div>
            <h3 className="font-medium text-sm text-foreground">Current Location</h3>
            <p className="text-xs text-text-secondary">{currentLocation?.address}</p>
          </div>
        </div>
        
        <div className="w-full h-32 bg-background rounded-brand-md overflow-hidden border">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Current Bus Location"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${currentLocation?.lat},${currentLocation?.lng}&z=16&output=embed`}
            className="border-0"
          ></iframe>
        </div>
      </div>
      {/* Next Stops */}
      <div className="mb-6">
        <h3 className="font-medium text-sm text-foreground mb-3">Upcoming Stops</h3>
        <div className="space-y-2">
          {nextStops?.map((stop, index) => (
            <div key={stop?.id} className="flex items-center justify-between p-3 bg-muted rounded-brand-md">
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  index === 0 ? 'bg-primary text-primary-foreground' : 'bg-background text-text-secondary border'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{stop?.name}</p>
                  <p className="text-xs text-text-secondary">{stop?.distance} away</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono font-medium text-foreground">{stop?.eta}</p>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={12} className="text-text-secondary" />
                  <span className="text-xs text-text-secondary">{stop?.passengers}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Route Deviation Reporting */}
      <div className="mb-6">
        <h3 className="font-medium text-sm text-foreground mb-3">Report Delay/Deviation</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {deviationReasons?.map((reason) => (
            <Button
              key={reason?.id}
              variant="outline"
              size="sm"
              onClick={() => handleRouteDeviation(reason?.name)}
              iconName={reason?.icon}
              iconPosition="left"
              iconSize={14}
              className="touch-optimized justify-start text-xs"
            >
              {reason?.name}
            </Button>
          ))}
        </div>
      </div>
      {/* Recent Deviations */}
      {routeDeviations?.length > 0 && (
        <div>
          <h3 className="font-medium text-sm text-foreground mb-3">Recent Deviations</h3>
          <div className="space-y-2">
            {routeDeviations?.map((deviation) => (
              <div key={deviation?.id} className="p-3 bg-warning/10 border border-warning/20 rounded-brand-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm text-foreground">{deviation?.reason}</p>
                    <p className="text-xs text-text-secondary">{deviation?.location} • {deviation?.time}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-warning font-medium">
                      +{deviation?.estimatedDelay} min delay
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="mt-6 flex space-x-3">
        <Button
          variant="outline"
          size="sm"
          iconName="Navigation"
          iconPosition="left"
          iconSize={16}
          className="touch-optimized flex-1"
        >
          GPS Navigation
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="MessageSquare"
          iconPosition="left"
          iconSize={16}
          className="touch-optimized flex-1"
        >
          Update Passengers
        </Button>
      </div>
    </div>
  );
};

export default RouteStatus;