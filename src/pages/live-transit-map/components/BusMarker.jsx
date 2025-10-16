import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const BusMarker = ({ 
  bus, 
  onClick, 
  isSelected = false,
  showETA = false 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getCrowdColor = (level) => {
    switch (level) {
      case 'low': return 'text-success';
      case 'medium': return 'text-warning';
      case 'high': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getCrowdBg = (level) => {
    switch (level) {
      case 'low': return 'bg-success/10';
      case 'medium': return 'bg-warning/10';
      case 'high': return 'bg-destructive/10';
      default: return 'bg-muted';
    }
  };

  return (
    <div 
      className="relative cursor-pointer transform transition-all duration-200 hover:scale-110"
      onClick={() => onClick(bus)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Bus Icon */}
      <div className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
        isSelected 
          ? 'bg-primary text-primary-foreground shadow-elevation scale-125' 
          : 'bg-background border-2 border-primary text-primary shadow-subtle'
      } ${bus?.isMoving ? 'pulse-live' : ''}`}>
        <Icon name="Bus" size={16} />
        
        {/* Direction Indicator */}
        <div 
          className="absolute -top-1 -right-1 w-3 h-3 bg-secondary rounded-full"
          style={{
            transform: `rotate(${bus?.heading || 0}deg)`
          }}
        >
          <div className="w-1 h-1 bg-background rounded-full absolute top-0.5 left-1"></div>
        </div>
      </div>
      {/* Crowd Level Indicator */}
      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border border-background ${
        getCrowdBg(bus?.crowdLevel)
      } ${getCrowdColor(bus?.crowdLevel)}`}>
        <div className="w-full h-full rounded-full opacity-60"></div>
      </div>
      {/* Hover/Selected Info Card */}
      {(isHovered || isSelected || showETA) && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 bg-popover border border-border rounded-brand-md shadow-elevation p-3 z-20">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-sm text-foreground">Bus {bus?.number}</span>
              <span className={`px-2 py-0.5 text-xs rounded-full ${
                bus?.status === 'on-time' ?'bg-success/10 text-success' 
                  : bus?.status === 'delayed' ?'bg-warning/10 text-warning' :'bg-muted text-muted-foreground'
              }`}>
                {bus?.status === 'on-time' ? 'On Time' : bus?.status === 'delayed' ? 'Delayed' : 'Unknown'}
              </span>
            </div>
            
            <div className="text-xs text-text-secondary">
              Route: {bus?.routeName}
            </div>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">Next Stop:</span>
              <span className="font-medium text-foreground">{bus?.nextStop}</span>
            </div>
            
            {bus?.eta && (
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary">ETA:</span>
                <span className="font-mono font-medium text-primary">{bus?.eta}</span>
              </div>
            )}
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">Crowd Level:</span>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${getCrowdBg(bus?.crowdLevel)}`}></div>
                <span className={`font-medium capitalize ${getCrowdColor(bus?.crowdLevel)}`}>
                  {bus?.crowdLevel}
                </span>
              </div>
            </div>
            
            <div className="text-xs text-text-secondary">
              Passengers: {bus?.passengerCount}/{bus?.capacity}
            </div>
          </div>
          
          {/* Arrow pointing to bus */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 translate-y-[-1px] w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover"></div>
        </div>
      )}
    </div>
  );
};

export default BusMarker;
