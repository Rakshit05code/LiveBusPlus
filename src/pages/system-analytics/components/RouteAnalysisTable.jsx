import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RouteAnalysisTable = ({ routes, onRouteSelect }) => {
  const [sortField, setSortField] = useState('efficiency');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedRoutes = [...routes]?.sort((a, b) => {
    const aValue = a?.[sortField];
    const bValue = b?.[sortField];
    
    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 90) return 'text-success';
    if (efficiency >= 75) return 'text-warning';
    return 'text-destructive';
  };

  const getLoadFactorColor = (loadFactor) => {
    if (loadFactor >= 80) return 'bg-destructive/10 text-destructive';
    if (loadFactor >= 60) return 'bg-warning/10 text-warning';
    return 'bg-success/10 text-success';
  };

  const SortButton = ({ field, children }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center space-x-1 text-left font-medium text-text-secondary hover:text-foreground transition-colors"
    >
      <span>{children}</span>
      <Icon 
        name={sortField === field ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
        size={16} 
      />
    </button>
  );

  return (
    <div className="bg-card border border-border rounded-brand-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading text-lg text-foreground">Route Performance Analysis</h3>
            <p className="text-sm text-text-secondary mt-1">Detailed metrics for all active routes</p>
          </div>
          <Button variant="outline" iconName="Download" iconPosition="left" iconSize={16}>
            Export Data
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 border-b border-border">
                <SortButton field="routeNumber">Route</SortButton>
              </th>
              <th className="text-left p-4 border-b border-border">
                <SortButton field="efficiency">Efficiency</SortButton>
              </th>
              <th className="text-left p-4 border-b border-border">
                <SortButton field="onTimePerformance">On-Time %</SortButton>
              </th>
              <th className="text-left p-4 border-b border-border">
                <SortButton field="loadFactor">Load Factor</SortButton>
              </th>
              <th className="text-left p-4 border-b border-border">
                <SortButton field="dailyRiders">Daily Riders</SortButton>
              </th>
              <th className="text-left p-4 border-b border-border">
                <SortButton field="revenue">Revenue</SortButton>
              </th>
              <th className="text-left p-4 border-b border-border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedRoutes?.map((route) => (
              <tr key={route?.id} className="hover:bg-muted/30 transition-colors">
                <td className="p-4 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-mono font-medium text-primary">{route?.routeNumber}</span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{route?.name}</div>
                      <div className="text-sm text-text-secondary">{route?.distance} km</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 border-b border-border">
                  <div className={`font-medium ${getEfficiencyColor(route?.efficiency)}`}>
                    {route?.efficiency}%
                  </div>
                </td>
                <td className="p-4 border-b border-border">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${route?.onTimePerformance}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-foreground">{route?.onTimePerformance}%</span>
                  </div>
                </td>
                <td className="p-4 border-b border-border">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLoadFactorColor(route?.loadFactor)}`}>
                    {route?.loadFactor}%
                  </span>
                </td>
                <td className="p-4 border-b border-border">
                  <div className="font-medium text-foreground">{route?.dailyRiders?.toLocaleString()}</div>
                </td>
                <td className="p-4 border-b border-border">
                  <div className="font-medium text-foreground">${route?.revenue?.toLocaleString()}</div>
                </td>
                <td className="p-4 border-b border-border">
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      iconName="Eye" 
                      iconPosition="left" 
                      iconSize={14}
                      onClick={() => onRouteSelect(route)}
                    >
                      View
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      iconName="Settings" 
                      iconPosition="left" 
                      iconSize={14}
                    >
                      Optimize
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RouteAnalysisTable;