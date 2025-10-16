import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PredictiveInsights = ({ insights, onInsightAction }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Insights', icon: 'Brain' },
    { id: 'capacity', label: 'Capacity', icon: 'Users' },
    { id: 'maintenance', label: 'Maintenance', icon: 'Wrench' },
    { id: 'demand', label: 'Demand', icon: 'TrendingUp' },
    { id: 'efficiency', label: 'Efficiency', icon: 'Zap' }
  ];

  const filteredInsights = selectedCategory === 'all' 
    ? insights 
    : insights?.filter(insight => insight?.category === selectedCategory);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted text-text-secondary border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'Circle';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-text-secondary';
  };

  return (
    <div className="bg-card border border-border rounded-brand-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading text-lg text-foreground">Predictive Insights</h3>
          <p className="text-sm text-text-secondary mt-1">AI-powered recommendations for system optimization</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left" iconSize={14}>
            Refresh
          </Button>
          <Button variant="outline" size="sm" iconName="Settings" iconPosition="left" iconSize={14}>
            Configure
          </Button>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex items-center space-x-2 mb-6 overflow-x-auto">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-brand-md text-sm font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-text-secondary hover:text-foreground hover:bg-muted/80'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.label}</span>
          </button>
        ))}
      </div>
      {/* Insights List */}
      <div className="space-y-4">
        {filteredInsights?.map((insight) => (
          <div key={insight?.id} className="border border-border rounded-brand-lg p-4 hover:border-primary/30 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(insight?.priority)}`}>
                  <div className="flex items-center space-x-1">
                    <Icon name={getPriorityIcon(insight?.priority)} size={12} />
                    <span className="capitalize">{insight?.priority}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground mb-1">{insight?.title}</h4>
                  <p className="text-sm text-text-secondary mb-2">{insight?.description}</p>
                  
                  {/* Metrics */}
                  <div className="flex items-center space-x-4 text-xs text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Icon name="Target" size={12} />
                      <span>Confidence: </span>
                      <span className={`font-medium ${getConfidenceColor(insight?.confidence)}`}>
                        {insight?.confidence}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>Impact: {insight?.estimatedImpact}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={12} />
                      <span>Timeline: {insight?.timeline}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  iconName="Eye" 
                  iconPosition="left" 
                  iconSize={14}
                  onClick={() => onInsightAction(insight?.id, 'view')}
                >
                  Details
                </Button>
                <Button 
                  variant="default" 
                  size="sm" 
                  iconName="Play" 
                  iconPosition="left" 
                  iconSize={14}
                  onClick={() => onInsightAction(insight?.id, 'implement')}
                >
                  Implement
                </Button>
              </div>
            </div>

            {/* Recommended Actions */}
            {insight?.recommendedActions && insight?.recommendedActions?.length > 0 && (
              <div className="border-t border-border pt-3 mt-3">
                <h5 className="text-sm font-medium text-foreground mb-2">Recommended Actions:</h5>
                <div className="space-y-1">
                  {insight?.recommendedActions?.map((action, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="ArrowRight" size={12} />
                      <span>{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Expected Outcomes */}
            {insight?.expectedOutcomes && (
              <div className="bg-muted/30 rounded-brand-md p-3 mt-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={14} className="text-success" />
                  <span className="text-sm font-medium text-foreground">Expected Outcomes:</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {Object.entries(insight?.expectedOutcomes)?.map(([key, value]) => (
                    <div key={key} className="text-sm">
                      <span className="text-text-secondary capitalize">{key?.replace(/([A-Z])/g, ' $1')}: </span>
                      <span className="font-medium text-success">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {filteredInsights?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Brain" size={48} className="text-text-secondary mx-auto mb-4" />
          <h4 className="font-medium text-foreground mb-2">No insights available</h4>
          <p className="text-sm text-text-secondary">
            {selectedCategory === 'all' ?'No predictive insights generated yet. Check back later for AI-powered recommendations.'
              : `No ${selectedCategory} insights available at the moment.`
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default PredictiveInsights;