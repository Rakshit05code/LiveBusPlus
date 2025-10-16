import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import RouteSearchForm from './components/RouteSearchForm';
import RouteCard from './components/RouteCard';
import LiveTrafficAlert from './components/LiveTrafficAlert';
import SavedRoutes from './components/SavedRoutes';
import WeatherImpactCard from './components/WeatherImpactCard';
import AccessibilityOptions from './components/AccessibilityOptions';
import AIChatbot from '../../components/ai/AIChatbot';
import AIRouteSuggestions from '../../components/ai/AIRouteSuggestions';

const RoutePlanner = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [accessibilityOptions, setAccessibilityOptions] = useState({});
  const [activeTab, setActiveTab] = useState('search');
  const [searchData, setSearchData] = useState(null);

  // Enhanced mock data for Indian cities
  const mockRoutes = [
    {
      id: 1,
      name: "Express Route via Connaught Place",
      duration: "32 min",
      isRecommended: true,
      walkingDistance: "0.3 km",
      cost: "₹25",
      carbonSaved: "4.2 kg",
      busNumbers: ["42", "15", "28"],
      steps: [
        {
          type: "walk",
          description: "Walk to Rajiv Chowk Metro Station",
          duration: "3 min"
        },
        {
          type: "bus",
          routeNumber: "42",
          routeColor: "#0066FF",
          description: "DTC Express to ISBT Kashmere Gate",
          duration: "18 min",
          crowdLevel: "medium"
        },
        {
          type: "bus",
          routeNumber: "15",
          routeColor: "#00B4D8", 
          description: "Local to Cyber City Gurgaon",
          duration: "8 min",
          crowdLevel: "low"
        },
        {
          type: "walk",
          description: "Walk to destination",
          duration: "3 min"
        }
      ]
    },
    {
      id: 2,
      name: "Scenic Route via India Gate",
      duration: "41 min",
      isRecommended: false,
      walkingDistance: "0.5 km",
      cost: "₹20",
      carbonSaved: "4.8 kg",
      busNumbers: ["505", "615"],
      steps: [
        {
          type: "walk",
          description: "Walk to India Gate Bus Stand",
          duration: "5 min"
        },
        {
          type: "bus",
          routeNumber: "505",
          routeColor: "#FF6B35",
          description: "Delhi Tourism Bus",
          duration: "25 min",
          crowdLevel: "low"
        },
        {
          type: "bus",
          routeNumber: "615",
          routeColor: "#10B981",
          description: "DMRC Feeder Bus",
          duration: "8 min",
          crowdLevel: "high"
        },
        {
          type: "walk",
          description: "Walk to destination",
          duration: "3 min"
        }
      ]
    },
    {
      id: 3,
      name: "Direct Route (AC Bus)",
      duration: "28 min",
      isRecommended: false,
      walkingDistance: "0.7 km",
      cost: "₹40",
      carbonSaved: "3.9 kg",
      busNumbers: ["X1", "A1"],
      steps: [
        {
          type: "walk",
          description: "Walk to Express Terminal",
          duration: "8 min"
        },
        {
          type: "bus",
          routeNumber: "X1",
          routeColor: "#8B5CF6",
          description: "DTC AC Express Limited Stops",
          duration: "15 min",
          crowdLevel: "medium"
        },
        {
          type: "walk",
          description: "Walk to destination",
          duration: "5 min"
        }
      ]
    }
  ];

  // Enhanced mock saved routes with Indian locations
  const mockSavedRoutes = [
    {
      id: 1,
      name: "Home to Office",
      from: "Dwarka Sector 21",
      to: "Cyber City Gurgaon",
      frequency: "daily",
      avgDuration: "45 min",
      cost: "₹35",
      walkingDistance: "0.4 km",
      usageCount: 47,
      nextDepartures: ["8:15 AM", "8:30 AM", "8:45 AM"]
    },
    {
      id: 2,
      name: "Weekend Shopping",
      from: "Lajpat Nagar",
      to: "Select City Walk Mall",
      frequency: "weekly",
      avgDuration: "25 min",
      cost: "₹25",
      walkingDistance: "0.2 km",
      usageCount: 12,
      nextDepartures: ["10:00 AM", "10:30 AM", "11:00 AM"]
    }
  ];

  // Enhanced mock traffic alerts with Indian context
  const mockAlerts = [
    {
      type: "delay",
      severity: "high",
      title: "Route 42 Heavy Delays",
      description: "Heavy traffic at ITO junction causing 15-20 minute delays. Avoid Ring Road route.",
      time: "2 min ago",
      affectedRoutes: ["42", "15", "28"],
      alternativeAction: "Consider Route 505 via India Gate"
    },
    {
      type: "weather",
      severity: "medium",
      title: "Delhi Smog Alert",
      description: "Poor air quality may affect visibility. Buses running with reduced speed for safety.",
      time: "15 min ago",
      affectedRoutes: ["All Routes"]
    },
    {
      type: "construction",
      severity: "low",
      title: "Road Work at Dhaula Kuan",
      description: "Metro construction causing minor delays. Single lane traffic.",
      time: "1 hour ago",
      affectedRoutes: ["505", "615"]
    }
  ];

  // Enhanced weather data
  const mockWeatherData = {
    condition: "Hazy",
    temperature: "28°C",
    waitingTimeAdjustment: "5",
    impacts: [
      {
        severity: "medium", 
        title: "Delhi Air Quality Poor",
        description: "AQI 301 - Very Poor. Consider AC buses. Carry mask for outdoor walking.",
        recommendation: "Prefer metro connectivity where available"
      }
    ]
  };

  useEffect(() => {
    // Simulate initial data loading
    const timer = setTimeout(() => {
      setSearchResults(mockRoutes);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (searchFormData) => {
    setIsSearching(true);
    setSelectedRoute(null);
    setSearchData(searchFormData); // Store search data for AI
    
    // Simulate API call with Indian context
    setTimeout(() => {
      setSearchResults(mockRoutes);
      setIsSearching(false);
    }, 2000);
  };

  const handleRouteSelect = (route) => {
    setSelectedRoute(route);
  };

  const handleSavedRouteSelect = (route) => {
    console.log('Using saved route:', route);
  };

  const handleDeleteSavedRoute = (routeId) => {
    console.log('Deleting route:', routeId);
  };

  const handleAISuggestionApply = (suggestionData) => {
    console.log('Applying AI suggestion:', suggestionData);
    // You can process the AI suggestion and add it to search results
  };

  const tabs = [
    { id: 'search', label: 'Plan Route', icon: 'Search' },
    { id: 'saved', label: 'Saved Routes', icon: 'Heart' },
    { id: 'accessibility', label: 'Accessibility', icon: 'Accessibility' },
    { id: 'ai-assist', label: 'AI Assist', icon: 'Bot' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Route Planner - LiveBus+ Smart Transit</title>
        <meta name="description" content="AI-powered journey planning for Indian bus networks with real-time insights and route optimization." />
      </Helmet>
      <Header 
        isCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'} pt-16`}>
        <div className="p-6">
          {/* Enhanced Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-brand-lg flex items-center justify-center">
                <Icon name="Route" size={24} className="text-white" />
              </div>
              <div>
                <h1 className="font-display text-3xl text-foreground">AI Route Planner</h1>
                <p className="text-text-secondary">Smart journey planning for Indian bus networks</p>
              </div>
            </div>

            {/* Enhanced Live System Status */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full pulse-live"></div>
                <span className="text-text-secondary">System Status: </span>
                <span className="font-medium text-success">Operational</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Bot" size={14} className="text-primary" />
                <span className="text-text-secondary">AI Assistant: </span>
                <span className="font-medium text-primary">Ready</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={14} className="text-text-secondary" />
                <span className="text-text-secondary">Active Users: </span>
                <span className="font-mono text-foreground">18,547</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={14} className="text-text-secondary" />
                <span className="text-text-secondary">Coverage: </span>
                <span className="font-medium text-foreground">25+ Indian Cities</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Search & Options */}
            <div className="xl:col-span-1 space-y-6">
              {/* Enhanced Tab Navigation */}
              <div className="bg-card border border-border rounded-brand-lg p-2">
                <div className="grid grid-cols-2 gap-1">
                  {tabs?.map((tab) => (
                    <Button
                      key={tab?.id}
                      variant={activeTab === tab?.id ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setActiveTab(tab?.id)}
                      iconName={tab?.icon}
                      iconPosition="left"
                      iconSize={14}
                      className="justify-center text-xs"
                    >
                      {tab?.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              {activeTab === 'search' && (
                <RouteSearchForm 
                  onSearch={handleSearch}
                  isLoading={isSearching}
                />
              )}

              {activeTab === 'saved' && (
                <SavedRoutes
                  savedRoutes={mockSavedRoutes}
                  onSelectRoute={handleSavedRouteSelect}
                  onDeleteRoute={handleDeleteSavedRoute}
                />
              )}

              {activeTab === 'accessibility' && (
                <AccessibilityOptions
                  options={accessibilityOptions}
                  onChange={setAccessibilityOptions}
                />
              )}

              {activeTab === 'ai-assist' && (
                <div className="bg-card border border-border rounded-brand-lg p-4">
                  <div className="text-center py-8">
                    <Icon name="Bot" size={48} className="text-primary mx-auto mb-4" />
                    <h3 className="font-heading text-lg text-foreground mb-2">AI Assistant</h3>
                    <p className="text-text-secondary mb-4">
                      Get personalized route suggestions powered by Indian bus system expertise.
                    </p>
                    <p className="text-xs text-text-secondary">
                      Click the chat button in the bottom-right corner to start a conversation.
                    </p>
                  </div>
                </div>
              )}

              {/* Enhanced Weather Impact */}
              <WeatherImpactCard weatherData={mockWeatherData} />

              {/* Live Alerts with Indian context */}
              <div className="bg-card border border-border rounded-brand-lg p-4">
                <LiveTrafficAlert alerts={mockAlerts} />
              </div>
            </div>

            {/* Right Column - Results */}
            <div className="xl:col-span-2 space-y-6">
              {/* AI Route Suggestions */}
              {searchData && (
                <AIRouteSuggestions
                  searchData={searchData}
                  onApplySuggestion={handleAISuggestionApply}
                />
              )}

              {/* Search Results Header */}
              {searchResults?.length > 0 && (
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-heading text-xl text-foreground">Route Options</h2>
                    <p className="text-sm text-text-secondary">
                      {searchResults?.length} routes found • Enhanced with AI insights
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" iconName="Filter" iconPosition="left">
                      Filter
                    </Button>
                    <Button variant="outline" size="sm" iconName="ArrowUpDown" iconPosition="left">
                      Sort
                    </Button>
                  </div>
                </div>
              )}

              {/* Loading State */}
              {isSearching && (
                <div className="space-y-4">
                  {[1, 2, 3]?.map((i) => (
                    <div key={i} className="bg-card border border-border rounded-brand-lg p-6">
                      <div className="animate-pulse">
                        <div className="flex items-center justify-between mb-4">
                          <div className="h-4 bg-muted rounded w-1/3"></div>
                          <div className="h-6 bg-muted rounded w-16"></div>
                        </div>
                        <div className="space-y-3">
                          <div className="h-3 bg-muted rounded w-full"></div>
                          <div className="h-3 bg-muted rounded w-2/3"></div>
                          <div className="h-3 bg-muted rounded w-1/2"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Route Results */}
              {!isSearching && searchResults?.length > 0 && (
                <div className="space-y-4">
                  {searchResults?.map((route) => (
                    <RouteCard
                      key={route?.id}
                      route={route}
                      onSelect={handleRouteSelect}
                      isSelected={selectedRoute?.id === route?.id}
                    />
                  ))}
                </div>
              )}

              {/* Enhanced Empty State */}
              {!isSearching && searchResults?.length === 0 && (
                <div className="bg-card border border-border rounded-brand-lg p-12 text-center">
                  <Icon name="MapPin" size={48} className="text-text-secondary mx-auto mb-4" />
                  <h3 className="font-heading text-xl text-foreground mb-2">Plan Your Journey with AI</h3>
                  <p className="text-text-secondary mb-6 max-w-md mx-auto">
                    Enter your starting point and destination to get AI-powered route suggestions with real-time insights for Indian bus networks.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    <Button variant="outline" size="sm">
                      Popular Routes
                    </Button>
                    <Button variant="outline" size="sm">
                      Airport Connectivity
                    </Button>
                    <Button variant="outline" size="sm">
                      Metro Feeder
                    </Button>
                  </div>
                  <p className="text-xs text-text-secondary">
                    💡 Try asking our AI: "Best route from Connaught Place to Gurgaon during office hours"
                  </p>
                </div>
              )}

              {/* Selected Route Details */}
              {selectedRoute && (
                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-brand-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading text-lg text-foreground">Selected Route</h3>
                    <Button
                      variant="default"
                      iconName="Navigation"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Start Navigation
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-background/50 rounded-brand-md">
                      <Icon name="Clock" size={20} className="text-primary mx-auto mb-2" />
                      <div className="font-mono text-lg font-medium text-foreground">{selectedRoute?.duration}</div>
                      <div className="text-xs text-text-secondary">Total Time</div>
                    </div>
                    <div className="text-center p-4 bg-background/50 rounded-brand-md">
                      <Icon name="Footprints" size={20} className="text-primary mx-auto mb-2" />
                      <div className="font-mono text-lg font-medium text-foreground">{selectedRoute?.walkingDistance}</div>
                      <div className="text-xs text-text-secondary">Walking</div>
                    </div>
                    <div className="text-center p-4 bg-background/50 rounded-brand-md">
                      <Icon name="IndianRupee" size={20} className="text-primary mx-auto mb-2" />
                      <div className="font-mono text-lg font-medium text-foreground">{selectedRoute?.cost}</div>
                      <div className="text-xs text-text-secondary">Total Fare</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* AI Chatbot */}
      <AIChatbot 
        routeContext={searchData}
        onSuggestionSelect={handleAISuggestionApply}
      />
    </div>
  );
};

export default RoutePlanner;