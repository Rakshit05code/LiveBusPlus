import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LiveTransitMap from './pages/live-transit-map';
import RoutePlanner from './pages/route-planner';
import SystemAnalytics from './pages/system-analytics';
import ConductorDashboard from './pages/conductor-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LiveTransitMap />} />
        <Route path="/live-transit-map" element={<LiveTransitMap />} />
        <Route path="/route-planner" element={<RoutePlanner />} />
        <Route path="/system-analytics" element={<SystemAnalytics />} />
        <Route path="/conductor-dashboard" element={<ConductorDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
