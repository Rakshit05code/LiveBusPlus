import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RouteFilter = ({ 
  routes = [], 
  selectedRoutes = [], 
  onRouteToggle, 
  onClearAll, 
  onSelectAll,
  isCollapsed = false,
  onToggleCollapse 
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoutes = routes?.filter(route =>
    route?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    route?.number?.toString()?.includes(searchTerm)
  );

  const getRouteColor = (route) => {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500',
      'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-red-500'
    ];
    return colors?.[route?.id % colors?.length];
  };

  return (
    <div className={`absolute top-4 left-4 z-10 bg-background border border-border rounded-brand-lg shadow-elevation transition-all duration-300 ${
      isCollapsed ? 'w-12' : 'w-80'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <div>
            <h3 className="font-medium text-foreground">Route Filter</h3>
            <p className="text-xs text-text-secondary">
              {selectedRoutes?.length} of {routes?.length} routes active
            </p>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="touch-optimized"
        >
          <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={20} />
        </Button>
      </div>
      {!isCollapsed && (
        <div className="p-4 space-y-4">
          {/* Search */}
          <Input
            type="search"
            placeholder="Search routes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />

          {/* Quick Actions */}
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onSelectAll}
              className="flex-1"
            >
              Select All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onClearAll}
              className="flex-1"
            >
              Clear All
            </Button>
          </div>

          {/* Route List */}
          <div className="max-h-64 overflow-y-auto space-y-2">
            {filteredRoutes?.map((route) => (
              <div
                key={route?.id}
                className={`flex items-center space-x-3 p-3 rounded-brand-md border transition-colors cursor-pointer touch-target ${
                  selectedRoutes?.includes(route?.id)
                    ? 'border-primary bg-primary/5' :'border-border hover:bg-muted'
                }`}
                onClick={() => onRouteToggle(route?.id)}
              >
                {/* Route Color Indicator */}
                <div className={`w-4 h-4 rounded-full ${getRouteColor(route)} flex-shrink-0`}></div>
                
                {/* Route Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm text-foreground">
                      Route {route?.number}
                    </span>
                    {route?.isExpress && (
                      <span className="px-1.5 py-0.5 text-xs bg-accent/10 text-accent rounded">
                        EXPRESS
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary truncate">
                    {route?.name}
                  </p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-text-secondary">
                      {route?.activeBuses} buses
                    </span>
                    <span className="text-xs text-text-secondary">
                      {route?.frequency} min
                    </span>
                  </div>
                </div>

                {/* Selection Indicator */}
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  selectedRoutes?.includes(route?.id)
                    ? 'bg-primary border-primary' :'border-border'
                }`}>
                  {selectedRoutes?.includes(route?.id) && (
                    <Icon name="Check" size={12} className="text-primary-foreground" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredRoutes?.length === 0 && (
            <div className="text-center py-8">
              <Icon name="Search" size={32} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-text-secondary">No routes found</p>
            </div>
          )}

          {/* Active Filters Summary */}
          {selectedRoutes?.length > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between text-xs text-text-secondary">
                <span>Showing {selectedRoutes?.length} routes</span>
                <button
                  onClick={onClearAll}
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RouteFilter;