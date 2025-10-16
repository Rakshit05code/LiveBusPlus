import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapControls = ({ 
  onZoomIn, 
  onZoomOut, 
  onCenterLocation, 
  onToggleLayer, 
  activeLayers = {},
  isHighContrast,
  onToggleContrast 
}) => {
  const [isLayerMenuOpen, setIsLayerMenuOpen] = useState(false);

  const layerOptions = [
    { key: 'traffic', label: 'Traffic Conditions', icon: 'Car', color: 'text-warning' },
    { key: 'accessibility', label: 'Accessibility Stops', icon: 'Accessibility', color: 'text-primary' },
    { key: 'alerts', label: 'Service Alerts', icon: 'AlertTriangle', color: 'text-destructive' },
    { key: 'routes', label: 'All Routes', icon: 'Route', color: 'text-secondary' }
  ];

  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
      {/* Zoom Controls */}
      <div className="bg-background border border-border rounded-brand-lg shadow-elevation overflow-hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={onZoomIn}
          className="rounded-none border-b border-border touch-optimized"
        >
          <Icon name="Plus" size={20} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onZoomOut}
          className="rounded-none touch-optimized"
        >
          <Icon name="Minus" size={20} />
        </Button>
      </div>
      {/* Location & Settings Controls */}
      <div className="bg-background border border-border rounded-brand-lg shadow-elevation overflow-hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCenterLocation}
          className="rounded-none border-b border-border touch-optimized"
        >
          <Icon name="MapPin" size={20} />
        </Button>
        
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsLayerMenuOpen(!isLayerMenuOpen)}
            className={`rounded-none border-b border-border touch-optimized ${
              isLayerMenuOpen ? 'bg-muted' : ''
            }`}
          >
            <Icon name="Layers" size={20} />
          </Button>
          
          {/* Layer Menu */}
          {isLayerMenuOpen && (
            <div className="absolute right-full top-0 mr-2 w-56 bg-popover border border-border rounded-brand-md shadow-elevation">
              <div className="p-3">
                <h3 className="font-medium text-sm text-foreground mb-3">Map Layers</h3>
                <div className="space-y-2">
                  {layerOptions?.map((layer) => (
                    <button
                      key={layer?.key}
                      onClick={() => onToggleLayer(layer?.key)}
                      className={`w-full flex items-center justify-between p-2 rounded-brand-sm transition-colors touch-target ${
                        activeLayers?.[layer?.key] ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Icon name={layer?.icon} size={16} className={layer?.color} />
                        <span className="text-sm">{layer?.label}</span>
                      </div>
                      <div className={`w-4 h-4 rounded border-2 transition-colors ${
                        activeLayers?.[layer?.key] 
                          ? 'bg-primary border-primary' :'border-border'
                      }`}>
                        {activeLayers?.[layer?.key] && (
                          <Icon name="Check" size={12} className="text-primary-foreground" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleContrast}
          className={`rounded-none touch-optimized ${
            isHighContrast ? 'bg-foreground text-background' : ''
          }`}
        >
          <Icon name="Sun" size={20} />
        </Button>
      </div>
    </div>
  );
};

export default MapControls;