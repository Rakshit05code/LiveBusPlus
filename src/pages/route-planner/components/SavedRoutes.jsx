import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SavedRoutes = ({ savedRoutes, onSelectRoute, onDeleteRoute }) => {
  const [expandedRoute, setExpandedRoute] = useState(null);

  const toggleExpanded = (routeId) => {
    setExpandedRoute(expandedRoute === routeId ? null : routeId);
  };

  const getFrequencyColor = (frequency) => {
    switch (frequency) {
      case 'daily': return 'text-success bg-success/10';
      case 'weekly': return 'text-primary bg-primary/10';
      case 'occasional': return 'text-text-secondary bg-muted';
      default: return 'text-text-secondary bg-muted';
    }
  };

  if (!savedRoutes || savedRoutes?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-brand-lg p-6 text-center">
        <Icon name="Heart" size={32} className="text-text-secondary mx-auto mb-3" />
        <h3 className="font-medium text-foreground mb-2">No Saved Routes</h3>
        <p className="text-sm text-text-secondary mb-4">
          Save your favorite routes for quick access and personalized departure reminders.
        </p>
        <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
          Plan Your First Route
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-brand-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Heart" size={20} className="text-primary" />
          <h3 className="font-heading text-lg text-foreground">Saved Routes</h3>
        </div>
        <span className="text-sm text-text-secondary">{savedRoutes?.length} routes</span>
      </div>
      <div className="space-y-3">
        {savedRoutes?.map((route) => (
          <div 
            key={route?.id}
            className="border border-border rounded-brand-md p-4 hover:shadow-subtle transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground truncate">{route?.name}</h4>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getFrequencyColor(route?.frequency)}`}>
                    {route?.frequency}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <span className="flex items-center space-x-1">
                    <Icon name="MapPin" size={12} />
                    <span className="truncate">{route?.from}</span>
                  </span>
                  <Icon name="ArrowRight" size={12} />
                  <span className="flex items-center space-x-1">
                    <Icon name="MapPin" size={12} />
                    <span className="truncate">{route?.to}</span>
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleExpanded(route?.id)}
                >
                  <Icon 
                    name={expandedRoute === route?.id ? "ChevronUp" : "ChevronDown"} 
                    size={16} 
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDeleteRoute(route?.id)}
                >
                  <Icon name="Trash2" size={16} className="text-destructive" />
                </Button>
              </div>
            </div>

            {expandedRoute === route?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{route?.avgDuration}</div>
                    <div className="text-xs text-text-secondary">Avg Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{route?.cost}</div>
                    <div className="text-xs text-text-secondary">Fare</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{route?.walkingDistance}</div>
                    <div className="text-xs text-text-secondary">Walking</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{route?.usageCount}</div>
                    <div className="text-xs text-text-secondary">Times Used</div>
                  </div>
                </div>

                {route?.nextDepartures && (
                  <div className="mb-4">
                    <h5 className="text-sm font-medium text-foreground mb-2">Next Departures</h5>
                    <div className="flex space-x-2">
                      {route?.nextDepartures?.map((time, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-muted text-text-secondary text-xs font-mono rounded"
                        >
                          {time}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => onSelectRoute(route)}
                    iconName="Navigation"
                    iconPosition="left"
                    iconSize={14}
                    className="flex-1"
                  >
                    Use This Route
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Bell"
                    iconPosition="left"
                    iconSize={14}
                  >
                    Set Reminder
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedRoutes;