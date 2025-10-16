import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import LiveMap from './components/LiveMap';
import MapControls from './components/MapControls';
import RouteFilter from './components/RouteFilter';
import SystemStatus from './components/SystemStatus';
import Icon from '../../components/AppIcon';



const LiveTransitMap = () => {
  const [selectedBus, setSelectedBus] = useState(null);
  const [activeLayers, setActiveLayers] = useState({
    traffic: false,
    accessibility: true,
    alerts: true,
    routes: false
  });
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [selectedRoutes, setSelectedRoutes] = useState([1, 2, 3, 4, 5]);
  const [isRouteFilterCollapsed, setIsRouteFilterCollapsed] = useState(false);
  const [isStatusCollapsed, setIsStatusCollapsed] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 });
  const [mapZoom, setMapZoom] = useState(12);
  const [systemData, setSystemData] = useState({
    activeBuses: 127,
    onTimePercentage: 94.2,
    activeRoutes: 24,
    systemLoad: 78
  });

  // Mock routes data
  const routes = [
    { id: 1, number: 'M15', name: 'M15 Select Bus Service - 1st/2nd Avenues', activeBuses: 8, frequency: 6, isExpress: true },
    { id: 2, number: 'M14', name: 'M14A Select Bus Service - 14th Street Crosstown', activeBuses: 6, frequency: 8, isExpress: true },
    { id: 3, number: 'M23', name: 'M23 Select Bus Service - 23rd Street Crosstown', activeBuses: 5, frequency: 10, isExpress: false },
    { id: 4, number: 'M34', name: 'M34 Select Bus Service - 34th Street Crosstown', activeBuses: 7, frequency: 7, isExpress: true },
    { id: 5, number: 'M42', name: 'M42 Select Bus Service - 42nd Street Crosstown', activeBuses: 9, frequency: 5, isExpress: true },
    { id: 6, number: 'M57', name: 'M57 Select Bus Service - 57th Street Crosstown', activeBuses: 4, frequency: 12, isExpress: false },
    { id: 7, number: 'M79', name: 'M79 Select Bus Service - 79th Street Crosstown', activeBuses: 3, frequency: 15, isExpress: false },
    { id: 8, number: 'M86', name: 'M86 Select Bus Service - 86th Street Crosstown', activeBuses: 5, frequency: 10, isExpress: false }
  ];

  // Mock buses data
  const buses = [
    {
      id: 'bus_001',
      number: 'M15-001',
      routeName: 'M15 Select Bus Service',
      lat: 40.7589,
      lng: -73.9851,
      heading: 180,
      isMoving: true,
      status: 'on-time',
      nextStop: 'Union Square - 14th St',
      eta: '3 min',
      crowdLevel: 'medium',
      passengerCount: 28,
      capacity: 40,
      routeId: 1
    },
    {
      id: 'bus_002',
      number: 'M14-002',
      routeName: 'M14A Select Bus Service',
      lat: 40.7505,
      lng: -73.9934,
      heading: 90,
      isMoving: true,
      status: 'delayed',
      nextStop: '14th St & 8th Ave',
      eta: '7 min',
      crowdLevel: 'high',
      passengerCount: 35,
      capacity: 40,
      routeId: 2
    },
    {
      id: 'bus_003',
      number: 'M23-003',
      routeName: 'M23 Select Bus Service',
      lat: 40.7431,
      lng: -74.0074,
      heading: 270,
      isMoving: false,
      status: 'on-time',
      nextStop: '23rd St & 6th Ave',
      eta: '1 min',
      crowdLevel: 'low',
      passengerCount: 12,
      capacity: 40,
      routeId: 3
    },
    {
      id: 'bus_004',
      number: 'M34-004',
      routeName: 'M34 Select Bus Service',
      lat: 40.7505,
      lng: -73.9857,
      heading: 45,
      isMoving: true,
      status: 'on-time',
      nextStop: 'Herald Square - 34th St',
      eta: '4 min',
      crowdLevel: 'medium',
      passengerCount: 22,
      capacity: 40,
      routeId: 4
    },
    {
      id: 'bus_005',
      number: 'M42-005',
      routeName: 'M42 Select Bus Service',
      lat: 40.7580,
      lng: -73.9855,
      heading: 315,
      isMoving: true,
      status: 'on-time',
      nextStop: 'Times Square - 42nd St',
      eta: '2 min',
      crowdLevel: 'high',
      passengerCount: 38,
      capacity: 40,
      routeId: 5
    }
  ];

  // Filter buses based on selected routes
  const filteredBuses = buses?.filter(bus => selectedRoutes?.includes(bus?.routeId));

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemData(prev => ({
        ...prev,
        activeBuses: prev?.activeBuses + Math.floor(Math.random() * 3) - 1,
        onTimePercentage: Math.max(90, Math.min(98, prev?.onTimePercentage + (Math.random() - 0.5) * 2)),
        systemLoad: Math.max(60, Math.min(95, prev?.systemLoad + (Math.random() - 0.5) * 5))
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Handle map controls
  const handleZoomIn = () => {
    setMapZoom(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setMapZoom(prev => Math.max(prev - 1, 8));
  };

  const handleCenterLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          setMapCenter({
            lat: position?.coords?.latitude,
            lng: position?.coords?.longitude
          });
        },
        () => {
          // Fallback to NYC coordinates
          setMapCenter({ lat: 40.7128, lng: -74.0060 });
        }
      );
    }
  };

  const handleToggleLayer = (layerKey) => {
    setActiveLayers(prev => ({
      ...prev,
      [layerKey]: !prev?.[layerKey]
    }));
  };

  const handleToggleContrast = () => {
    setIsHighContrast(prev => !prev);
  };

  // Handle route filtering
  const handleRouteToggle = (routeId) => {
    setSelectedRoutes(prev => 
      prev?.includes(routeId) 
        ? prev?.filter(id => id !== routeId)
        : [...prev, routeId]
    );
  };

  const handleSelectAllRoutes = () => {
    setSelectedRoutes(routes?.map(route => route?.id));
  };

  const handleClearAllRoutes = () => {
    setSelectedRoutes([]);
  };

  // Handle bus selection
  const handleBusSelect = (bus) => {
    setSelectedBus(selectedBus?.id === bus?.id ? null : bus);
  };

  return (
    <div className={`min-h-screen bg-background ${isHighContrast ? 'contrast-125' : ''}`}>
      <Helmet>
        <title>Live Transit Map - LiveBus+ Smart Transit</title>
        <meta name="description" content="Real-time bus tracking and route visualization for NYC public transportation. Track buses, view crowd levels, and plan your journey with live updates." />
        <meta name="keywords" content="live transit, bus tracking, NYC buses, real-time transportation, route planning" />
      </Helmet>
      <Header onToggleSidebar={() => {}} />
      <main className="pt-16 h-screen">
        <div className="relative h-full w-full">
          {/* Main Map Container */}
          <div className="absolute inset-0">
            <LiveMap
              buses={filteredBuses}
              selectedBus={selectedBus}
              onBusSelect={handleBusSelect}
              activeLayers={activeLayers}
              isHighContrast={isHighContrast}
              center={mapCenter}
              zoom={mapZoom}
            />
          </div>

          {/* Route Filter Panel */}
          <RouteFilter
            routes={routes}
            selectedRoutes={selectedRoutes}
            onRouteToggle={handleRouteToggle}
            onClearAll={handleClearAllRoutes}
            onSelectAll={handleSelectAllRoutes}
            isCollapsed={isRouteFilterCollapsed}
            onToggleCollapse={() => setIsRouteFilterCollapsed(!isRouteFilterCollapsed)}
          />

          {/* Map Controls */}
          <MapControls
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onCenterLocation={handleCenterLocation}
            onToggleLayer={handleToggleLayer}
            activeLayers={activeLayers}
            isHighContrast={isHighContrast}
            onToggleContrast={handleToggleContrast}
          />

          {/* System Status Panel */}
          <SystemStatus
            isCollapsed={isStatusCollapsed}
            onToggleCollapse={() => setIsStatusCollapsed(!isStatusCollapsed)}
            systemData={systemData}
          />

          {/* Selected Bus Details */}
          {selectedBus && (
            <div className="absolute bottom-4 right-4 w-80 bg-background border border-border rounded-brand-lg shadow-elevation p-4 z-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-foreground">Bus Details</h3>
                <button
                  onClick={() => setSelectedBus(null)}
                  className="text-text-secondary hover:text-foreground transition-colors"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Bus Number:</span>
                  <span className="font-mono font-medium text-foreground">{selectedBus?.number}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Route:</span>
                  <span className="text-sm text-foreground">{selectedBus?.routeName}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Next Stop:</span>
                  <span className="text-sm font-medium text-foreground">{selectedBus?.nextStop}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">ETA:</span>
                  <span className="font-mono font-medium text-primary">{selectedBus?.eta}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Status:</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    selectedBus?.status === 'on-time' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                  }`}>
                    {selectedBus?.status === 'on-time' ? 'On Time' : 'Delayed'}
                  </span>
                </div>
                
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-text-secondary">Occupancy:</span>
                    <span className="text-sm text-foreground">
                      {selectedBus?.passengerCount}/{selectedBus?.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        selectedBus?.crowdLevel === 'low' ? 'bg-success' :
                        selectedBus?.crowdLevel === 'medium' ? 'bg-warning' : 'bg-destructive'
                      }`}
                      style={{ width: `${(selectedBus?.passengerCount / selectedBus?.capacity) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-text-secondary mt-1">
                    <span>Empty</span>
                    <span className="capitalize">{selectedBus?.crowdLevel}</span>
                    <span>Full</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Stats Overlay */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
            <div className="flex items-center space-x-4 bg-background/95 backdrop-blur-brand border border-border rounded-brand-lg px-6 py-3 shadow-elevation">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full pulse-live"></div>
                <span className="text-sm font-medium text-foreground">
                  {filteredBuses?.length} buses tracked
                </span>
              </div>
              <div className="w-px h-4 bg-border"></div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">
                  {selectedRoutes?.length} routes active
                </span>
              </div>
              <div className="w-px h-4 bg-border"></div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">
                  Last update: {new Date()?.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LiveTransitMap;