import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const AccessibilityOptions = ({ options, onChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const accessibilityFeatures = [
    {
      id: 'wheelchair',
      label: 'Wheelchair Accessible',
      description: 'Routes with low-floor buses and accessible stops',
      icon: 'Accessibility'
    },
    {
      id: 'audio',
      label: 'Audio Announcements',
      description: 'Buses with clear audio stop announcements',
      icon: 'Volume2'
    },
    {
      id: 'visual',
      label: 'Visual Displays',
      description: 'Clear digital displays for route information',
      icon: 'Eye'
    },
    {
      id: 'priority-seating',
      label: 'Priority Seating',
      description: 'Buses with designated priority seating areas',
      icon: 'Users'
    },
    {
      id: 'step-free',
      label: 'Step-Free Access',
      description: 'Routes avoiding stairs and steep inclines',
      icon: 'Minus'
    },
    {
      id: 'assistance',
      label: 'Driver Assistance',
      description: 'Trained drivers for mobility assistance',
      icon: 'HandHeart'
    }
  ];

  const handleFeatureChange = (featureId, checked) => {
    const updatedOptions = {
      ...options,
      [featureId]: checked
    };
    onChange(updatedOptions);
  };

  const activeCount = Object.values(options || {})?.filter(Boolean)?.length;

  return (
    <div className="bg-card border border-border rounded-brand-lg p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Accessibility" size={16} className="text-success" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">Accessibility Options</h3>
            <p className="text-sm text-text-secondary">
              {activeCount > 0 ? `${activeCount} features selected` : 'Customize for your needs'}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accessibilityFeatures?.map((feature) => (
              <div key={feature?.id} className="flex items-start space-x-3 p-3 rounded-brand-md hover:bg-muted/50 transition-colors">
                <Checkbox
                  checked={options?.[feature?.id] || false}
                  onChange={(e) => handleFeatureChange(feature?.id, e?.target?.checked)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name={feature?.icon} size={14} className="text-success" />
                    <span className="font-medium text-sm text-foreground">{feature?.label}</span>
                  </div>
                  <p className="text-xs text-text-secondary">{feature?.description}</p>
                </div>
              </div>
            ))}
          </div>

          {activeCount > 0 && (
            <div className="mt-4 p-3 bg-success/5 border border-success/20 rounded-brand-md">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-sm font-medium text-success">
                  Routes will be filtered to match your accessibility needs
                </span>
              </div>
            </div>
          )}

          <div className="flex space-x-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onChange({})}
              className="flex-1"
            >
              Clear All
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => setIsExpanded(false)}
              className="flex-1"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessibilityOptions;