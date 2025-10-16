import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ShiftSummary = ({ shiftData, onGenerateReport }) => {
  const [summaryStats, setSummaryStats] = useState({
    totalHours: 7.5,
    totalPassengers: 234,
    totalRevenue: 587.50,
    routesCompleted: 3,
    onTimePercentage: 94,
    incidents: 1,
    averageCapacity: 68
  });

  const [performanceMetrics, setPerformanceMetrics] = useState([
    { metric: 'Punctuality', score: 94, target: 90, status: 'excellent' },
    { metric: 'Passenger Satisfaction', score: 87, target: 85, status: 'good' },
    { metric: 'Safety Record', score: 100, target: 95, status: 'excellent' },
    { metric: 'Revenue Collection', score: 98, target: 95, status: 'excellent' }
  ]);

  const [routeBreakdown, setRouteBreakdown] = useState([
    { 
      route: 'Route 42A - Morning', 
      duration: '2h 30m', 
      passengers: 89, 
      revenue: 223.50,
      onTime: true,
      incidents: 0
    },
    { 
      route: 'Route 42A - Afternoon', 
      duration: '2h 45m', 
      passengers: 95, 
      revenue: 237.50,
      onTime: true,
      incidents: 1
    },
    { 
      route: 'Route 42A - Evening', 
      duration: '2h 15m', 
      passengers: 50, 
      revenue: 126.50,
      onTime: false,
      incidents: 0
    }
  ]);

  const getScoreColor = (score, target) => {
    if (score >= target + 5) return 'text-success';
    if (score >= target) return 'text-primary';
    return 'text-warning';
  };

  const getScoreBgColor = (score, target) => {
    if (score >= target + 5) return 'bg-success';
    if (score >= target) return 'bg-primary';
    return 'bg-warning';
  };

  const handleGenerateReport = () => {
    const reportData = {
      conductorId: 'COND-001',
      date: new Date()?.toLocaleDateString(),
      shiftDuration: summaryStats?.totalHours,
      summary: summaryStats,
      performance: performanceMetrics,
      routes: routeBreakdown,
      generatedAt: new Date()?.toISOString()
    };
    
    onGenerateReport(reportData);
  };

  return (
    <div className="bg-card rounded-brand-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-foreground">Shift Summary</h2>
        <div className="flex items-center space-x-2">
          <Icon name="BarChart3" size={16} className="text-text-secondary" />
          <span className="text-sm text-text-secondary">Performance Overview</span>
        </div>
      </div>
      {/* Key Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="text-sm text-text-secondary">Hours Worked</span>
          </div>
          <p className="font-mono text-2xl font-medium text-foreground">
            {summaryStats?.totalHours}h
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-secondary" />
            <span className="text-sm text-text-secondary">Passengers</span>
          </div>
          <p className="font-mono text-2xl font-medium text-foreground">
            {summaryStats?.totalPassengers?.toLocaleString()}
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="DollarSign" size={16} className="text-success" />
            <span className="text-sm text-text-secondary">Revenue</span>
          </div>
          <p className="font-mono text-2xl font-medium text-foreground">
            ${summaryStats?.totalRevenue?.toFixed(0)}
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Route" size={16} className="text-accent" />
            <span className="text-sm text-text-secondary">Routes</span>
          </div>
          <p className="font-mono text-2xl font-medium text-foreground">
            {summaryStats?.routesCompleted}
          </p>
        </div>
      </div>
      {/* Performance Metrics */}
      <div className="mb-6">
        <h3 className="font-medium text-sm text-foreground mb-4">Performance Metrics</h3>
        <div className="space-y-4">
          {performanceMetrics?.map((metric, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">{metric?.metric}</span>
                <div className="flex items-center space-x-2">
                  <span className={`font-mono font-medium ${getScoreColor(metric?.score, metric?.target)}`}>
                    {metric?.score}%
                  </span>
                  <span className="text-xs text-text-secondary">
                    (Target: {metric?.target}%)
                  </span>
                </div>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${getScoreBgColor(metric?.score, metric?.target)}`}
                  style={{ width: `${Math.min(metric?.score, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Route Breakdown */}
      <div className="mb-6">
        <h3 className="font-medium text-sm text-foreground mb-3">Route Breakdown</h3>
        <div className="space-y-3">
          {routeBreakdown?.map((route, index) => (
            <div key={index} className="p-4 bg-muted rounded-brand-md">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm text-foreground">{route?.route}</h4>
                <div className="flex items-center space-x-2">
                  {route?.onTime ? (
                    <Icon name="CheckCircle" size={16} className="text-success" />
                  ) : (
                    <Icon name="Clock" size={16} className="text-warning" />
                  )}
                  <span className={`text-xs ${route?.onTime ? 'text-success' : 'text-warning'}`}>
                    {route?.onTime ? 'On Time' : 'Delayed'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Duration:</span>
                  <span className="font-mono ml-2 text-foreground">{route?.duration}</span>
                </div>
                <div>
                  <span className="text-text-secondary">Passengers:</span>
                  <span className="font-mono ml-2 text-foreground">{route?.passengers}</span>
                </div>
                <div>
                  <span className="text-text-secondary">Revenue:</span>
                  <span className="font-mono ml-2 text-foreground">${route?.revenue?.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-text-secondary">Incidents:</span>
                  <span className={`font-mono ml-2 ${route?.incidents > 0 ? 'text-warning' : 'text-success'}`}>
                    {route?.incidents}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Overall Performance Score */}
      <div className="mb-6 p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-brand-md border border-primary/10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-foreground">Overall Performance</h3>
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={20} className="text-primary" />
            <span className="font-mono text-xl font-medium text-primary">
              {Math.round(performanceMetrics?.reduce((acc, metric) => acc + metric?.score, 0) / performanceMetrics?.length)}%
            </span>
          </div>
        </div>
        <p className="text-sm text-text-secondary">
          Excellent performance today! You exceeded targets in most areas and maintained high safety standards.
        </p>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          onClick={handleGenerateReport}
          iconName="FileText"
          iconPosition="left"
          iconSize={16}
          className="touch-optimized flex-1"
        >
          Generate Full Report
        </Button>
        <Button
          variant="outline"
          iconName="Share"
          iconPosition="left"
          iconSize={16}
          className="touch-optimized flex-1"
        >
          Share Summary
        </Button>
        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          iconSize={16}
          className="touch-optimized flex-1"
        >
          Export Data
        </Button>
      </div>
      {/* Next Shift Info */}
      <div className="mt-6 p-3 bg-muted rounded-brand-md">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-sm text-foreground">Next Shift</h4>
            <p className="text-xs text-text-secondary">Tomorrow, 6:00 AM - Route 42A</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="Calendar"
            iconPosition="left"
            iconSize={14}
            className="touch-optimized"
          >
            View Schedule
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShiftSummary;