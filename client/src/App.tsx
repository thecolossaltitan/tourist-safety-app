import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import DashboardLayout from "@/components/DashboardLayout";
import AnomalyAlerts from "@/pages/AnomalyAlerts";
import EmergencyDispatch from "@/pages/EmergencyDispatch";
import IncidentReports from "@/pages/IncidentReports";
import NotFound from "@/pages/not-found";
import { useState, useEffect } from "react";

//todo: remove mock functionality - replace with real API calls for alert counts
const mockAlertCounts = {
  anomalyAlerts: 3,
  reports: 7,
  highRiskDispatch: 2
};

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/anomaly-alerts" />} />
      <Route path="/anomaly-alerts" component={AnomalyAlerts} />
      <Route path="/reports">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Reports Section</h2>
            <p className="text-muted-foreground">
              Manual reports submitted by tourists will be displayed here.
              This section has similar functionality to Anomaly Alerts but focuses on user-submitted reports.
            </p>
          </div>
        </div>
      </Route>
      <Route path="/emergency-dispatch" component={EmergencyDispatch} />
      <Route path="/geofence-zones">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Geofence Zones</h2>
            <p className="text-muted-foreground">
              Interactive map interface for defining and monitoring restricted areas.
              Officers can draw geofence boundaries and set alert configurations.
            </p>
          </div>
        </div>
      </Route>
      <Route path="/incident-reports" component={IncidentReports} />
      <Route path="/system-settings">
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">System Settings</h2>
            <p className="text-muted-foreground">
              Administrative controls for user management, alert thresholds,
              notification preferences, and system monitoring.
            </p>
          </div>
        </div>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <DashboardLayout alertCounts={mockAlertCounts}>
          <Router />
        </DashboardLayout>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
