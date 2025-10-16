import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricsCard from './components/MetricsCard';
import PerformanceChart from './components/PerformanceChart';
import RouteAnalysisTable from './components/RouteAnalysisTable';
import HeatMapVisualization from './components/HeatMapVisualization';
import PredictiveInsights from './components/PredictiveInsights';
import RealtimeDashboard from './components/RealtimeDashboard';

const SystemAnalytics = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('today');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for system metrics
  const systemMetrics = [
    {
      title: "System Uptime",
      value: "99.8%",
      change: "+0.2%",
      changeType: "positive",
      icon: "Activity",
      description: "Last 30 days",
      trend: 98
    },
    {
      title: "Active Buses",
      value: "127",
      change: "+5",
      changeType: "positive",
      icon: "Truck",
      description: "Currently operating",
      trend: 85
    },
    {
      title: "On-Time Performance",
      value: "94.2%",
      change: "-1.3%",
      changeType: "negative",
      icon: "Clock",
      description: "Average across routes",
      trend: 94
    },
    {
      title: "Daily Ridership",
      value: "28,473",
      change: "+12.5%",
      changeType: "positive",
      icon: "Users",
      description: "Today\'s passengers",
      trend: 76
    },
    {
      title: "Revenue Today",
      value: "$45,892",
      change: "+8.7%",
      changeType: "positive",
      icon: "DollarSign",
      description: "Fare collection",
      trend: 82
    },
    {
      title: "Fuel Efficiency",
      value: "6.2 MPG",
      change: "+0.3",
      changeType: "positive",
      icon: "Fuel",
      description: "Fleet average",
      trend: 71
    }
  ];

  // Mock performance data
  const performanceData = [
    { time: "00:00", value: 45 },
    { time: "04:00", value: 23 },
    { time: "08:00", value: 89 },
    { time: "12:00", value: 76 },
    { time: "16:00", value: 92 },
    { time: "20:00", value: 67 },
    { time: "23:59", value: 34 }
  ];

  // Mock route analysis data
  const routeAnalysisData = [
    {
      id: 1,
      routeNumber: "101",
      name: "Downtown Express",
      distance: 15.2,
      efficiency: 94,
      onTimePerformance: 92,
      loadFactor: 78,
      dailyRiders: 2847,
      revenue: 8541
    },
    {
      id: 2,
      routeNumber: "205",
      name: "University Loop",
      distance: 8.7,
      efficiency: 87,
      onTimePerformance: 89,
      loadFactor: 85,
      dailyRiders: 1923,
      revenue: 5769
    },
    {
      id: 3,
      routeNumber: "312",
      name: "Airport Connector",
      distance: 22.1,
      efficiency: 91,
      onTimePerformance: 96,
      loadFactor: 65,
      dailyRiders: 1456,
      revenue: 7280
    },
    {
      id: 4,
      routeNumber: "450",
      name: "Suburban Circle",
      distance: 18.9,
      efficiency: 73,
      onTimePerformance: 78,
      loadFactor: 92,
      dailyRiders: 3201,
      revenue: 9603
    }
  ];

  // Mock heat map data
  const heatMapData = Array.from({ length: 7 }, (_, day) =>
    Array.from({ length: 24 }, (_, hour) => ({
      day,
      hour,
      ridership: Math.floor(Math.random() * 100) + 20,
      delays: Math.floor(Math.random() * 30),
      revenue: Math.floor(Math.random() * 5000) + 1000,
      satisfaction: Math.floor(Math.random() * 40) + 60
    }))
  )?.flat();

  // Mock predictive insights
  const predictiveInsights = [
    {
      id: 1,
      category: "capacity",
      priority: "high",
      title: "Route 101 Capacity Shortage Predicted",
      description: "Expected 15% increase in ridership during evening rush hours next week. Current capacity may be insufficient.",
      confidence: 87,
      estimatedImpact: "High",
      timeline: "Next 7 days",
      recommendedActions: [
        "Deploy additional bus on Route 101 during 5-7 PM",
        "Consider express service during peak hours",
        "Monitor passenger feedback for overcrowding"
      ],
      expectedOutcomes: {
        ridership: "+15%",
        satisfaction: "+12%",
        revenue: "+$2,400"
      }
    },
    {
      id: 2,
      category: "maintenance",
      priority: "medium",
      title: "Preventive Maintenance Window Identified",
      description: "Optimal maintenance schedule detected for Bus Fleet A based on usage patterns and weather forecasts.",
      confidence: 92,
      estimatedImpact: "Medium",
      timeline: "Next 14 days",
      recommendedActions: [
        "Schedule maintenance for buses #45-52 during low-demand period",
        "Prepare backup fleet for service continuity",
        "Notify passengers of potential minor delays"
      ],
      expectedOutcomes: {
        uptime: "+3%",
        costs: "-$8,500",
        efficiency: "+5%"
      }
    },
    {
      id: 3,
      category: "demand",
      priority: "low",
      title: "Weekend Service Optimization Opportunity",
      description: "Analysis shows 23% lower ridership on Saturday mornings. Route frequency can be optimized.",
      confidence: 78,
      estimatedImpact: "Low",
      timeline: "Next 30 days",
      recommendedActions: [
        "Reduce frequency on Routes 205 and 312 on Saturday mornings",
        "Reallocate buses to higher-demand routes",
        "Monitor passenger satisfaction during changes"
      ],
      expectedOutcomes: {
        efficiency: "+8%",
        costs: "-$1,200",
        satisfaction: "Neutral"
      }
    }
  ];

  // Mock system health data
  const systemHealth = [
    {
      id: 1,
      name: "GPS Tracking",
      status: "excellent",
      value: "99.9%",
      percentage: 99,
      description: "All buses reporting"
    },
    {
      id: 2,
      name: "Communication",
      status: "good",
      value: "98.2%",
      percentage: 98,
      description: "Driver connectivity"
    },
    {
      id: 3,
      name: "Payment Systems",
      status: "warning",
      value: "94.1%",
      percentage: 94,
      description: "Some terminals offline"
    },
    {
      id: 4,
      name: "Passenger Info",
      status: "excellent",
      value: "99.5%",
      percentage: 99,
      description: "Real-time updates"
    }
  ];

  // Mock alerts data
  const activeAlerts = [
    {
      id: 1,
      severity: "high",
      title: "Route 205 Delayed",
      description: "Traffic accident causing 15-minute delays on University Loop route.",
      timestamp: "2 minutes ago",
      location: "Main St & University Ave",
      affectedRoutes: ["205", "312"],
      status: "active"
    },
    {
      id: 2,
      severity: "medium",
      title: "Payment Terminal Offline",
      description: "Card reader at Downtown Station experiencing connectivity issues.",
      timestamp: "8 minutes ago",
      location: "Downtown Station",
      affectedRoutes: ["101", "450"],
      status: "active"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'performance', label: 'Performance', icon: 'TrendingUp' },
    { id: 'routes', label: 'Route Analysis', icon: 'Route' },
    { id: 'heatmap', label: 'Usage Patterns', icon: 'Map' },
    { id: 'insights', label: 'AI Insights', icon: 'Brain' },
    { id: 'realtime', label: 'Live Dashboard', icon: 'Activity' }
  ];

  const handleRouteSelect = (route) => {
    console.log('Selected route:', route);
    // Navigate to detailed route analysis or open modal
  };

  const handleInsightAction = (insightId, action) => {
    console.log('Insight action:', insightId, action);
    // Handle insight actions (view details, implement recommendation)
  };

  const handleAlertAction = (alertId, action) => {
    console.log('Alert action:', alertId, action);
    // Handle alert actions (view, resolve, escalate)
  };

  const handleExportData = () => {
    setIsLoading(true);
    // Simulate export process
    setTimeout(() => {
      setIsLoading(false);
      console.log('Data exported successfully');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isCollapsed={sidebarCollapsed} 
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-72'} pt-16`}>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-3xl text-foreground mb-2">System Analytics</h1>
              <p className="text-text-secondary">
                Performance insights and optimization recommendations for transit operations
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                iconName="Download" 
                iconPosition="left" 
                iconSize={16}
                loading={isLoading}
                onClick={handleExportData}
              >
                Export Report
              </Button>
              <Button 
                variant="default" 
                iconName="Settings" 
                iconPosition="left" 
                iconSize={16}
              >
                Configure Analytics
              </Button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-foreground hover:border-border'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* System Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {systemMetrics?.map((metric, index) => (
                    <MetricsCard key={index} {...metric} />
                  ))}
                </div>

                {/* Performance Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <PerformanceChart
                    title="Ridership Trends"
                    data={performanceData}
                    type="area"
                    color="#0066FF"
                  />
                  <PerformanceChart
                    title="On-Time Performance"
                    data={performanceData?.map(d => ({ ...d, value: d?.value + 10 }))}
                    type="line"
                    color="#10B981"
                  />
                </div>
              </>
            )}

            {activeTab === 'performance' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <PerformanceChart
                  title="System Efficiency Over Time"
                  data={performanceData}
                  type="line"
                  height={400}
                  color="#0066FF"
                />
                <PerformanceChart
                  title="Revenue Trends"
                  data={performanceData?.map(d => ({ ...d, value: d?.value * 1000 }))}
                  type="area"
                  height={400}
                  color="#10B981"
                />
                <PerformanceChart
                  title="Fuel Consumption"
                  data={performanceData?.map(d => ({ ...d, value: 100 - d?.value }))}
                  type="line"
                  height={400}
                  color="#F59E0B"
                />
                <PerformanceChart
                  title="Passenger Satisfaction"
                  data={performanceData?.map(d => ({ ...d, value: d?.value + 5 }))}
                  type="area"
                  height={400}
                  color="#8B5CF6"
                />
              </div>
            )}

            {activeTab === 'routes' && (
              <RouteAnalysisTable 
                routes={routeAnalysisData} 
                onRouteSelect={handleRouteSelect}
              />
            )}

            {activeTab === 'heatmap' && (
              <HeatMapVisualization
                data={heatMapData}
                title="Transit Usage Heat Map"
                timeRange={timeRange}
                onTimeRangeChange={setTimeRange}
              />
            )}

            {activeTab === 'insights' && (
              <PredictiveInsights
                insights={predictiveInsights}
                onInsightAction={handleInsightAction}
              />
            )}

            {activeTab === 'realtime' && (
              <RealtimeDashboard
                systemHealth={systemHealth}
                alerts={activeAlerts}
                onAlertAction={handleAlertAction}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SystemAnalytics;