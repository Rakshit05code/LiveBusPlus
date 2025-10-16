import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';
import { getAIRouteSuggestions, getStructuredRouteSuggestions } from '../../services/aiService';

const AIRouteSuggestions = ({ searchData, onApplySuggestion, className = '' }) => {
  const [suggestions, setSuggestions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showStructured, setShowStructured] = useState(false);

  useEffect(() => {
    if (searchData?.origin && searchData?.destination) {
      generateSuggestions();
    }
  }, [searchData]);

  const generateSuggestions = async () => {
    if (!searchData?.origin || !searchData?.destination) return;

    setIsLoading(true);
    setError(null);

    try {
      const query = `I need to travel from ${searchData?.origin} to ${searchData?.destination}${searchData?.travelTime ? ` at ${searchData?.travelTime}` : ''}. Please suggest the best bus routes.`;
      
      if (showStructured) {
        const structured = await getStructuredRouteSuggestions(query);
        setSuggestions({ structured, type: 'structured' });
      } else {
        const response = await getAIRouteSuggestions(query, searchData);
        setSuggestions({ response, type: 'conversational' });
      }
    } catch (err) {
      setError(err?.message || 'Failed to get AI suggestions');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplySuggestion = (routeData) => {
    if (onApplySuggestion) {
      onApplySuggestion(routeData);
    }
  };

  if (!searchData?.origin || !searchData?.destination) {
    return null;
  }

  return (
    <div className={`bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-brand-lg p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Icon name="Sparkles" size={14} className="text-white" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">AI Route Suggestions</h3>
            <p className="text-xs text-text-secondary">Powered by Indian bus system knowledge</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowStructured(!showStructured)}
            className="text-xs"
            iconName={showStructured ? "MessageSquare" : "List"}
            iconSize={12}
          >
            {showStructured ? 'Chat' : 'Details'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={generateSuggestions}
            disabled={isLoading}
            iconName="RefreshCw"
            iconSize={12}
            className="text-xs"
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-8">
          <div className="inline-flex items-center space-x-2 text-primary">
            <Icon name="Bot" size={20} className="animate-spin" />
            <span className="text-sm">AI is analyzing routes...</span>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="text-center py-4">
          <div className="text-destructive text-sm mb-2">{error}</div>
          <Button
            variant="outline"
            size="sm"
            onClick={generateSuggestions}
            iconName="RefreshCw"
            iconSize={14}
          >
            Try Again
          </Button>
        </div>
      )}

      {/* Suggestions Content */}
      {suggestions && !isLoading && !error && (
        <div className="space-y-4">
          {suggestions?.type === 'structured' ? (
            <StructuredSuggestions 
              data={suggestions?.structured}
              onApplySuggestion={handleApplySuggestion}
            />
          ) : (
            <ConversationalSuggestions 
              data={suggestions?.response}
              onApplySuggestion={handleApplySuggestion}
            />
          )}
        </div>
      )}
    </div>
  );
};

// Structured view component
const StructuredSuggestions = ({ data, onApplySuggestion }) => {
  return (
    <div className="space-y-4">
      {/* Primary Route */}
      <div className="bg-background/80 rounded-brand-md p-4 border border-success/20">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Star" size={16} className="text-success" />
          <h4 className="font-medium text-success">Recommended Route</h4>
        </div>
        <RouteCard route={data?.primary_route} onApply={onApplySuggestion} isPrimary />
      </div>

      {/* Alternative Routes */}
      {data?.alternative_routes && data?.alternative_routes?.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground flex items-center space-x-2">
            <Icon name="Route" size={16} />
            <span>Alternative Routes</span>
          </h4>
          {data?.alternative_routes?.map((route, index) => (
            <div key={index} className="bg-background/60 rounded-brand-md p-4 border border-border">
              <RouteCard route={route} onApply={onApplySuggestion} />
            </div>
          ))}
        </div>
      )}

      {/* Travel Tips */}
      {data?.travel_tips && data?.travel_tips?.length > 0 && (
        <div className="bg-background/60 rounded-brand-md p-4 border border-border">
          <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Lightbulb" size={16} />
            <span>Travel Tips</span>
          </h4>
          <ul className="space-y-2">
            {data?.travel_tips?.map((tip, index) => (
              <li key={index} className="text-sm text-text-secondary flex items-start space-x-2">
                <Icon name="CheckCircle" size={12} className="text-primary mt-1 flex-shrink-0" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Best Travel Times */}
      {data?.best_travel_times && data?.best_travel_times?.length > 0 && (
        <div className="bg-background/60 rounded-brand-md p-4 border border-border">
          <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>Best Travel Times</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {data?.best_travel_times?.map((time, index) => (
              <span
                key={index}
                className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-brand-sm border border-primary/20"
              >
                {time}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Conversational view component
const ConversationalSuggestions = ({ data, onApplySuggestion }) => {
  return (
    <div className="bg-background/80 rounded-brand-md p-4 border border-border">
      <div className="prose prose-sm max-w-none">
        <div className="whitespace-pre-wrap text-sm text-foreground leading-relaxed">
          {data?.suggestion}
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>AI-generated suggestion</span>
          <span>{new Date(data?.timestamp)?.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  );
};

// Route card component for structured data
const RouteCard = ({ route, onApply, isPrimary = false }) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h5 className="font-medium text-foreground">{route?.route_name}</h5>
        <Button
          variant={isPrimary ? "default" : "outline"}
          size="sm"
          onClick={() => onApply?.(route)}
          iconName="ArrowRight"
          iconSize={12}
          className="text-xs"
        >
          Use Route
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={14} className="text-text-secondary" />
          <span className="text-foreground">{route?.duration}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="IndianRupee" size={14} className="text-text-secondary" />
          <span className="text-foreground">{route?.cost}</span>
        </div>
      </div>

      {route?.bus_numbers && route?.bus_numbers?.length > 0 && (
        <div className="flex items-center space-x-2">
          <Icon name="Bus" size={14} className="text-text-secondary" />
          <div className="flex flex-wrap gap-1">
            {route?.bus_numbers?.map((busNumber, index) => (
              <span
                key={index}
                className="bg-primary/10 text-primary text-xs px-2 py-1 rounded border border-primary/20"
              >
                {busNumber}
              </span>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-text-secondary leading-relaxed">
        {route?.description}
      </p>
    </div>
  );
};

export default AIRouteSuggestions;