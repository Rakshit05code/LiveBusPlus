import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RouteCard = ({ route, onSelect, isSelected }) => {
  const getCrowdColor = (level) => {
    switch (level) {
      case 'low': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'high': return 'text-destructive bg-destructive/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getCrowdIcon = (level) => {
    switch (level) {
      case 'low': return 'Users';
      case 'medium': return 'Users2';
      case 'high': return 'Users';
      default: return 'Users';
    }
  };

  return (
    <div 
      className={`bg-card border rounded-brand-lg p-4 transition-all duration-200 cursor-pointer hover:shadow-elevation ${
        isSelected ? 'border-primary shadow-elevation' : 'border-border'
      }`}
      onClick={() => onSelect(route)}
    >
      {/* Route Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Route" size={16} className="text-primary" />
          <span className="font-medium text-foreground">{route?.name}</span>
          {route?.isRecommended && (
            <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-medium rounded-full">
              Recommended
            </span>
          )}
        </div>
        <div className="text-right">
          <div className="font-mono text-lg font-medium text-foreground">{route?.duration}</div>
          <div className="text-xs text-text-secondary">Total time</div>
        </div>
      </div>
      {/* Route Steps */}
      <div className="space-y-3 mb-4">
        {route?.steps?.map((step, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              {step?.type === 'walk' ? (
                <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                  <Icon name="Footprints" size={12} className="text-text-secondary" />
                </div>
              ) : (
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium`}
                     style={{ backgroundColor: step?.routeColor }}>
                  {step?.routeNumber}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground truncate">{step?.description}</span>
                <span className="text-xs text-text-secondary ml-2">{step?.duration}</span>
              </div>
              {step?.crowdLevel && (
                <div className="flex items-center space-x-1 mt-1">
                  <Icon name={getCrowdIcon(step?.crowdLevel)} size={12} className={getCrowdColor(step?.crowdLevel)} />
                  <span className={`text-xs font-medium ${getCrowdColor(step?.crowdLevel)}`}>
                    {step?.crowdLevel} crowd
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Route Details */}
      <div className="grid grid-cols-3 gap-4 py-3 border-t border-border">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Icon name="Footprints" size={14} className="text-text-secondary" />
            <span className="text-sm font-medium text-foreground">{route?.walkingDistance}</span>
          </div>
          <span className="text-xs text-text-secondary">Walking</span>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Icon name="DollarSign" size={14} className="text-text-secondary" />
            <span className="text-sm font-medium text-foreground">{route?.cost}</span>
          </div>
          <span className="text-xs text-text-secondary">Fare</span>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <Icon name="Leaf" size={14} className="text-success" />
            <span className="text-sm font-medium text-foreground">{route?.carbonSaved}</span>
          </div>
          <span className="text-xs text-text-secondary">CO₂ saved</span>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-2 mt-4">
        <Button
          variant="outline"
          size="sm"
          iconName="Heart"
          iconPosition="left"
          iconSize={14}
          className="flex-1"
        >
          Save Route
        </Button>
        <Button
          variant="default"
          size="sm"
          iconName="Navigation"
          iconPosition="left"
          iconSize={14}
          className="flex-1"
        >
          Start Journey
        </Button>
      </div>
    </div>
  );
};

export default RouteCard;