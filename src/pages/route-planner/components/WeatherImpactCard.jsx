import React from 'react';
import Icon from '../../../components/AppIcon';

const WeatherImpactCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const getWeatherIcon = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'sunny': return 'Sun';
      case 'cloudy': return 'Cloud';
      case 'rainy': return 'CloudRain';
      case 'snowy': return 'CloudSnow';
      case 'stormy': return 'CloudLightning';
      default: return 'Cloud';
    }
  };

  const getImpactColor = (level) => {
    switch (level) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-text-secondary bg-muted border-border';
    }
  };

  return (
    <div className="bg-card border border-border rounded-brand-lg p-4">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name={getWeatherIcon(weatherData?.condition)} size={16} className="text-primary" />
        </div>
        <div>
          <h3 className="font-medium text-foreground">Weather Impact</h3>
          <p className="text-sm text-text-secondary">{weatherData?.condition} • {weatherData?.temperature}</p>
        </div>
      </div>
      {weatherData?.impacts && weatherData?.impacts?.length > 0 && (
        <div className="space-y-2">
          {weatherData?.impacts?.map((impact, index) => (
            <div 
              key={index}
              className={`p-3 rounded-brand-md border ${getImpactColor(impact?.severity)}`}
            >
              <div className="flex items-start space-x-2">
                <Icon name="AlertCircle" size={14} className="mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{impact?.title}</p>
                  <p className="text-xs opacity-90 mt-1">{impact?.description}</p>
                  {impact?.recommendation && (
                    <p className="text-xs mt-2 font-medium">
                      💡 {impact?.recommendation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {weatherData?.waitingTimeAdjustment && (
        <div className="mt-4 p-3 bg-muted rounded-brand-md">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground">Outdoor waiting time adjustment:</span>
            <span className="text-sm font-medium text-primary">
              +{weatherData?.waitingTimeAdjustment} min
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherImpactCard;