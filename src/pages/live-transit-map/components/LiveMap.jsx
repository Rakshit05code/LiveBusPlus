import React, { useState, useEffect, useRef } from 'react';
import BusMarker from './BusMarker';

const LiveMap = ({ 
  buses = [], 
  selectedBus, 
  onBusSelect, 
  activeLayers = {},
  isHighContrast = false,
  center = { lat: 40.7128, lng: -74.0060 },
  zoom = 12 
}) => {
  const mapRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // Mock bus data with realistic NYC coordinates
  const mockBuses = [
    {
      id: 'bus_001',
      number: 'M15',
      routeName: 'M15 Select Bus Service',
      lat: 40.7589,
      lng: -73.9851,
      heading: 180,
      isMoving: true,
      status: 'on-time',
      nextStop: 'Union Square',
      eta: '3 min',
      crowdLevel: 'medium',
      passengerCount: 28,
      capacity: 40
    },
    {
      id: 'bus_002',
      number: 'M14',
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
      capacity: 40
    },
    {
      id: 'bus_003',
      number: 'M23',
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
      capacity: 40
    },
    {
      id: 'bus_004',
      number: 'M34',
      routeName: 'M34 Select Bus Service',
      lat: 40.7505,
      lng: -73.9857,
      heading: 45,
      isMoving: true,
      status: 'on-time',
      nextStop: 'Herald Square',
      eta: '4 min',
      crowdLevel: 'medium',
      passengerCount: 22,
      capacity: 40
    },
    {
      id: 'bus_005',
      number: 'M42',
      routeName: 'M42 Select Bus Service',
      lat: 40.7580,
      lng: -73.9855,
      heading: 315,
      isMoving: true,
      status: 'on-time',
      nextStop: 'Times Square',
      eta: '2 min',
      crowdLevel: 'high',
      crowdLevel: 'high',
      passengerCount: 38,
      capacity: 40
    }
  ];

  const activeBuses = buses?.length > 0 ? buses : mockBuses;

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position?.coords?.latitude,
            lng: position?.coords?.longitude
          });
        },
        (error) => {
          console.log('Location access denied');
        }
      );
    }
  }, []);

  // Simulate real-time bus movement
  useEffect(() => {
    const interval = setInterval(() => {
      // This would normally update bus positions from WebSocket
      // For demo purposes, we'll just trigger a re-render
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const mapSrc = `https://www.google.com/maps?q=${center?.lat},${center?.lng}&z=${zoom}&output=embed`;

  return (
    <div className="relative w-full h-full overflow-hidden rounded-brand-lg">
      {/* Google Maps Embed */}
      <iframe
        ref={mapRef}
        width="100%"
        height="100%"
        loading="lazy"
        title="Live Transit Map"
        referrerPolicy="no-referrer-when-downgrade"
        src={mapSrc}
        className={`w-full h-full ${isHighContrast ? 'contrast-125 brightness-110' : ''}`}
      />
      {/* Bus Markers Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {activeBuses?.map((bus) => {
          // Convert lat/lng to screen coordinates (simplified for demo)
          const x = ((bus?.lng - center?.lng) * 1000) + 50 + '%';
          const y = ((center?.lat - bus?.lat) * 1000) + 50 + '%';
          
          return (
            <div
              key={bus?.id}
              className="absolute pointer-events-auto"
              style={{
                left: x,
                top: y,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <BusMarker
                bus={bus}
                onClick={onBusSelect}
                isSelected={selectedBus?.id === bus?.id}
                showETA={selectedBus?.id === bus?.id}
              />
            </div>
          );
        })}
      </div>
      {/* User Location Marker */}
      {userLocation && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: '45%',
            top: '55%',
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="w-4 h-4 bg-primary rounded-full border-2 border-background shadow-elevation pulse-live">
            <div className="w-full h-full bg-primary/30 rounded-full animate-ping"></div>
          </div>
        </div>
      )}
      {/* Route Lines Overlay (when routes layer is active) */}
      {activeLayers?.routes && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00B4D8" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          
          {/* Sample route lines */}
          <path
            d="M 10% 30% Q 50% 20% 90% 40%"
            stroke="url(#routeGradient)"
            strokeWidth="3"
            fill="none"
            className="route-trace"
          />
          <path
            d="M 20% 60% Q 60% 50% 80% 70%"
            stroke="url(#routeGradient)"
            strokeWidth="3"
            fill="none"
            className="route-trace"
            style={{ animationDelay: '0.5s' }}
          />
        </svg>
      )}
      {/* Traffic Layer Overlay */}
      {activeLayers?.traffic && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-warning/10 to-transparent pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_30%_40%,rgba(239,68,68,0.1)_0%,transparent_50%)]"></div>
        </div>
      )}
      {/* Service Alerts Overlay */}
      {activeLayers?.alerts && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 pointer-events-none">
          <div className="bg-warning/90 text-warning-foreground px-4 py-2 rounded-brand-md shadow-elevation">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning-foreground rounded-full pulse-live"></div>
              <span className="text-sm font-medium">Service Alert: Route M15 experiencing delays</span>
            </div>
          </div>
        </div>
      )}
      {/* Loading Overlay */}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center opacity-0 pointer-events-none transition-opacity duration-300">
        <div className="bg-background border border-border rounded-brand-lg p-6 shadow-elevation">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-foreground font-medium">Loading live data...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMap;