import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all dashboard components
import ShiftManagement from './components/ShiftManagement';
import PassengerTracking from './components/PassengerTracking';
import DigitalTicketing from './components/DigitalTicketing';
import EmergencyAlerts from './components/EmergencyAlerts';
import RouteStatus from './components/RouteStatus';
import ShiftSummary from './components/ShiftSummary';

const ConductorDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [conductorData, setConductorData] = useState({
    id: 'COND-001',
    name: 'Michael Rodriguez',
    busNumber: 'BUS-247',
    route: 'Route 42A',
    shiftStatus: 'on-duty',
    shiftStart: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
  });
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'info', message: 'Route update: Minor delay expected at University Gate', time: '2:30 PM' },
    { id: 2, type: 'success', message: 'Digital payment system online and functioning', time: '2:15 PM' }
  ]);
  const [isOnline, setIsOnline] = useState(true);

  const location = useLocation();

  useEffect(() => {
    // Simulate online/offline status
    const handleOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);

    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  const dashboardTabs = [
    { id: 'overview', name: 'Overview', icon: 'LayoutDashboard' },
    { id: 'passengers', name: 'Passengers', icon: 'Users' },
    { id: 'ticketing', name: 'Ticketing', icon: 'CreditCard' },
    { id: 'route', name: 'Route', icon: 'Map' },
    { id: 'emergency', name: 'Emergency', icon: 'AlertTriangle' },
    { id: 'summary', name: 'Summary', icon: 'BarChart3' }
  ];

  const handleShiftUpdate = (shiftData) => {
    setConductorData(prev => ({
      ...prev,
      shiftStatus: shiftData?.status,
      shiftStart: shiftData?.startTime || prev?.shiftStart
    }));
    
    const notification = {
      id: Date.now(),
      type: 'info',
      message: `Shift ${shiftData?.status === 'on-duty' ? 'started' : 'ended'} successfully`,
      time: new Date()?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
  };

  const handleCapacityUpdate = (capacityData) => {
    const notification = {
      id: Date.now(),
      type: capacityData?.status === 'full' ? 'warning' : 'info',
      message: `Bus capacity updated: ${capacityData?.current}/${capacityData?.capacity} passengers (${capacityData?.percentage?.toFixed(0)}%)`,
      time: new Date()?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
  };

  const handleTicketSale = (ticketData) => {
    const notification = {
      id: Date.now(),
      type: 'success',
      message: `${ticketData?.type} - $${ticketData?.amount?.toFixed(2)} (${ticketData?.method})`,
      time: ticketData?.time
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
  };

  const handleEmergencyReport = (emergencyData) => {
    const notification = {
      id: Date.now(),
      type: 'error',
      message: `Emergency reported: ${emergencyData?.type}`,
      time: emergencyData?.time
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
  };

  const handleRouteUpdate = (routeData) => {
    const notification = {
      id: Date.now(),
      type: 'warning',
      message: `Route deviation: ${routeData?.reason} (+${routeData?.estimatedDelay} min)`,
      time: routeData?.time
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
  };

  const handleGenerateReport = (reportData) => {
    const notification = {
      id: Date.now(),
      type: 'success',
      message: 'Shift report generated successfully',
      time: new Date()?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    setNotifications(prev => [notification, ...prev?.slice(0, 4)]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ShiftManagement 
              currentShift={conductorData} 
              onShiftUpdate={handleShiftUpdate} 
            />
            <PassengerTracking 
              onCapacityUpdate={handleCapacityUpdate} 
            />
            <RouteStatus 
              onRouteUpdate={handleRouteUpdate} 
            />
            <div className="bg-card rounded-brand-lg border border-border p-6">
              <h3 className="font-heading text-lg text-foreground mb-4">Recent Notifications</h3>
              <div className="space-y-3">
                {notifications?.slice(0, 4)?.map((notification) => (
                  <div key={notification?.id} className="flex items-start space-x-3 p-3 bg-muted rounded-brand-md">
                    <Icon 
                      name={
                        notification?.type === 'error' ? 'AlertCircle' :
                        notification?.type === 'warning' ? 'AlertTriangle' :
                        notification?.type === 'success' ? 'CheckCircle' : 'Info'
                      } 
                      size={16} 
                      className={
                        notification?.type === 'error' ? 'text-error' :
                        notification?.type === 'warning' ? 'text-warning' :
                        notification?.type === 'success' ? 'text-success' : 'text-primary'
                      }
                    />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{notification?.message}</p>
                      <p className="text-xs text-text-secondary">{notification?.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'passengers':
        return <PassengerTracking onCapacityUpdate={handleCapacityUpdate} />;
      case 'ticketing':
        return <DigitalTicketing onTicketSale={handleTicketSale} />;
      case 'route':
        return <RouteStatus onRouteUpdate={handleRouteUpdate} />;
      case 'emergency':
        return <EmergencyAlerts onEmergencyReport={handleEmergencyReport} />;
      case 'summary':
        return <ShiftSummary shiftData={conductorData} onGenerateReport={handleGenerateReport} />;
      default:
        return null;
    }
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
        className="hidden lg:block"
      />
      <main className={`pt-16 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-72'
      }`}>
        <div className="p-6">
          {/* Dashboard Header */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h1 className="font-display text-3xl text-foreground mb-2">
                  Conductor Dashboard
                </h1>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <div className="flex items-center space-x-2">
                    <Icon name="User" size={16} />
                    <span>{conductorData?.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Bus" size={16} />
                    <span>{conductorData?.busNumber}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Route" size={16} />
                    <span>{conductorData?.route}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                {/* Online Status */}
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success pulse-live' : 'bg-error'}`}></div>
                  <span className="text-sm text-text-secondary">
                    {isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
                
                {/* Quick Actions */}
                <Button
                  variant="outline"
                  size="sm"
                  iconName="MessageSquare"
                  iconPosition="left"
                  iconSize={16}
                  className="touch-optimized"
                >
                  Contact Dispatch
                </Button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-border">
              <nav className="flex space-x-1 overflow-x-auto">
                {dashboardTabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium rounded-t-brand-md transition-colors whitespace-nowrap touch-target ${
                      activeTab === tab?.id
                        ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                        : 'text-text-secondary hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {renderTabContent()}
          </div>

          {/* Offline Mode Banner */}
          {!isOnline && (
            <div className="fixed bottom-4 left-4 right-4 lg:left-80 bg-warning text-warning-foreground p-4 rounded-brand-lg shadow-elevation z-50">
              <div className="flex items-center space-x-3">
                <Icon name="WifiOff" size={20} />
                <div>
                  <p className="font-medium">Offline Mode Active</p>
                  <p className="text-sm opacity-90">
                    Core functions available. Data will sync when connection is restored.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ConductorDashboard;