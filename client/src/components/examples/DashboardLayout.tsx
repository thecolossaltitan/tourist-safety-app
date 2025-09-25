import DashboardLayout from '../DashboardLayout';

export default function DashboardLayoutExample() {
  const mockAlertCounts = {
    anomalyAlerts: 3,
    reports: 7,
    highRiskDispatch: 2
  };

  return (
    <DashboardLayout alertCounts={mockAlertCounts}>
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-card-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Active Alerts</h3>
              <p className="text-2xl font-bold text-destructive">3</p>
              <p className="text-sm text-muted-foreground">High priority cases</p>
            </div>
            <div className="bg-card border border-card-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Reports</h3>
              <p className="text-2xl font-bold text-primary">7</p>
              <p className="text-sm text-muted-foreground">Pending review</p>
            </div>
            <div className="bg-card border border-card-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">Response Teams</h3>
              <p className="text-2xl font-bold text-green-600">12</p>
              <p className="text-sm text-muted-foreground">Units available</p>
            </div>
          </div>
          <div className="mt-8">
            <p className="text-muted-foreground">
              This is the main dashboard layout with sidebar navigation, header controls, 
              and dark mode toggle. The layout is fully responsive and follows government 
              design standards.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}