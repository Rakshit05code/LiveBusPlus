import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const HeatMapVisualization = ({ data, title, timeRange, onTimeRangeChange }) => {
  const [selectedMetric, setSelectedMetric] = useState('ridership');

  const metrics = [
    { id: 'ridership', label: 'Ridership', color: '#0066FF' },
    { id: 'delays', label: 'Delays', color: '#EF4444' },
    { id: 'revenue', label: 'Revenue', color: '#10B981' },
    { id: 'satisfaction', label: 'Satisfaction', color: '#F59E0B' }
  ];

  const timeRanges = [
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: 'This Quarter' }
  ];

  const getIntensityColor = (value, max) => {
    const intensity = value / max;
    const selectedColor = metrics?.find(m => m?.id === selectedMetric)?.color || '#0066FF';
    
    if (intensity > 0.8) return `${selectedColor}FF`;
    if (intensity > 0.6) return `${selectedColor}CC`;
    if (intensity > 0.4) return `${selectedColor}99`;
    if (intensity > 0.2) return `${selectedColor}66`;
    return `${selectedColor}33`;
  };

  const maxValue = Math.max(...data?.map(d => d?.[selectedMetric] || 0));

  return (
    <div className="bg-card border border-border rounded-brand-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading text-lg text-foreground">{title}</h3>
          <p className="text-sm text-text-secondary mt-1">Traffic patterns and usage intensity</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Metric Selector */}
          <div className="flex items-center space-x-2">
            {metrics?.map((metric) => (
              <button
                key={metric?.id}
                onClick={() => setSelectedMetric(metric?.id)}
                className={`px-3 py-1.5 rounded-brand-md text-sm font-medium transition-colors ${
                  selectedMetric === metric?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-text-secondary hover:text-foreground'
                }`}
              >
                {metric?.label}
              </button>
            ))}
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center space-x-2">
            {timeRanges?.map((range) => (
              <button
                key={range?.id}
                onClick={() => onTimeRangeChange(range?.id)}
                className={`px-3 py-1.5 rounded-brand-md text-sm font-medium transition-colors ${
                  timeRange === range?.id
                    ? 'bg-secondary text-secondary-foreground'
                    : 'bg-muted text-text-secondary hover:text-foreground'
                }`}
              >
                {range?.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Heat Map Grid */}
      <div className="space-y-4">
        {/* Time Labels */}
        <div className="grid grid-cols-25 gap-1">
          <div className="w-16"></div>
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} className="text-xs text-text-secondary text-center font-mono">
              {i?.toString()?.padStart(2, '0')}
            </div>
          ))}
        </div>

        {/* Heat Map Rows */}
        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']?.map((day, dayIndex) => (
          <div key={day} className="grid grid-cols-25 gap-1 items-center">
            <div className="w-16 text-sm font-medium text-foreground">{day}</div>
            {Array.from({ length: 24 }, (_, hour) => {
              const dataPoint = data?.find(d => d?.day === dayIndex && d?.hour === hour);
              const value = dataPoint?.[selectedMetric] || 0;
              const intensity = value / maxValue;
              
              return (
                <div
                  key={hour}
                  className="w-8 h-8 rounded border border-border/50 cursor-pointer hover:border-primary transition-all duration-200 group relative"
                  style={{ 
                    backgroundColor: intensity > 0 ? getIntensityColor(value, maxValue) : 'var(--color-muted)' 
                  }}
                  title={`${day} ${hour}:00 - ${metrics?.find(m => m?.id === selectedMetric)?.label}: ${value}`}
                >
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-popover border border-border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    {value}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-text-secondary">Intensity:</span>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-text-secondary">Low</span>
            <div className="flex space-x-1">
              {[0.2, 0.4, 0.6, 0.8, 1.0]?.map((intensity, index) => (
                <div
                  key={index}
                  className="w-4 h-4 rounded border border-border/50"
                  style={{ backgroundColor: getIntensityColor(intensity * maxValue, maxValue) }}
                ></div>
              ))}
            </div>
            <span className="text-xs text-text-secondary">High</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left" iconSize={14}>
            Export
          </Button>
          <Button variant="outline" size="sm" iconName="Share" iconPosition="left" iconSize={14}>
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeatMapVisualization;