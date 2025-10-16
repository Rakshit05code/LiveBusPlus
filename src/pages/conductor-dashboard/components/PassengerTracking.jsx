import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PassengerTracking = ({ onCapacityUpdate }) => {
  const [currentCount, setCurrentCount] = useState(23);
  const [maxCapacity] = useState(45);
  const [recentStops, setRecentStops] = useState([
    { id: 1, name: "Central Station", boarding: 8, alighting: 3, time: "2:15 PM" },
    { id: 2, name: "Market Square", boarding: 5, alighting: 7, time: "2:18 PM" },
    { id: 3, name: "University Gate", boarding: 12, alighting: 2, time: "2:22 PM" }
  ]);

  const capacityPercentage = (currentCount / maxCapacity) * 100;

  const getCapacityColor = () => {
    if (capacityPercentage >= 90) return 'text-error';
    if (capacityPercentage >= 70) return 'text-warning';
    return 'text-success';
  };

  const getCapacityBgColor = () => {
    if (capacityPercentage >= 90) return 'bg-error';
    if (capacityPercentage >= 70) return 'bg-warning';
    return 'bg-success';
  };

  const handleCountUpdate = (change) => {
    const newCount = Math.max(0, Math.min(maxCapacity, currentCount + change));
    setCurrentCount(newCount);
    onCapacityUpdate({
      current: newCount,
      capacity: maxCapacity,
      percentage: (newCount / maxCapacity) * 100,
      status: newCount >= maxCapacity * 0.9 ? 'full' : 
              newCount >= maxCapacity * 0.7 ? 'crowded' : 'comfortable'
    });
  };

  const addStopRecord = (boarding, alighting) => {
    const newStop = {
      id: Date.now(),
      name: "Current Stop",
      boarding,
      alighting,
      time: new Date()?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    };
    setRecentStops(prev => [newStop, ...prev?.slice(0, 4)]);
  };

  return (
    <div className="bg-card rounded-brand-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-foreground">Passenger Tracking</h2>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} className="text-text-secondary" />
          <span className="text-sm text-text-secondary">Live Count</span>
        </div>
      </div>
      {/* Current Capacity Display */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-text-secondary">Current Occupancy</span>
          <span className={`font-mono font-medium ${getCapacityColor()}`}>
            {currentCount}/{maxCapacity} ({capacityPercentage?.toFixed(0)}%)
          </span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${getCapacityBgColor()}`}
            style={{ width: `${Math.min(capacityPercentage, 100)}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-xs text-text-secondary mt-2">
          <span>Empty</span>
          <span>Comfortable (70%)</span>
          <span>Full</span>
        </div>
      </div>
      {/* Quick Count Controls */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="space-y-3">
          <h3 className="font-medium text-sm text-foreground">Boarding</h3>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCountUpdate(1)}
              iconName="Plus"
              iconSize={14}
              className="touch-optimized flex-1"
            >
              +1
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCountUpdate(5)}
              iconName="PlusCircle"
              iconSize={14}
              className="touch-optimized flex-1"
            >
              +5
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-medium text-sm text-foreground">Alighting</h3>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCountUpdate(-1)}
              iconName="Minus"
              iconSize={14}
              className="touch-optimized flex-1"
            >
              -1
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCountUpdate(-5)}
              iconName="MinusCircle"
              iconSize={14}
              className="touch-optimized flex-1"
            >
              -5
            </Button>
          </div>
        </div>
      </div>
      {/* Recent Stop Activity */}
      <div>
        <h3 className="font-medium text-sm text-foreground mb-3">Recent Stop Activity</h3>
        <div className="space-y-2">
          {recentStops?.map((stop) => (
            <div key={stop?.id} className="flex items-center justify-between p-3 bg-muted rounded-brand-md">
              <div className="flex-1">
                <p className="font-medium text-sm text-foreground">{stop?.name}</p>
                <p className="text-xs text-text-secondary">{stop?.time}</p>
              </div>
              <div className="flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                  <Icon name="ArrowUp" size={12} className="text-success" />
                  <span className="text-success font-medium">+{stop?.boarding}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="ArrowDown" size={12} className="text-error" />
                  <span className="text-error font-medium">-{stop?.alighting}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Capacity Alert */}
      {capacityPercentage >= 90 && (
        <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-brand-md">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-error" />
            <span className="text-sm text-error font-medium">
              Bus at maximum capacity - Consider passenger management
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PassengerTracking;