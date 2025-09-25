import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from '../DashboardSidebar';

export default function DashboardSidebarExample() {
  const mockAlertCounts = {
    anomalyAlerts: 3,
    reports: 7,
    highRiskDispatch: 2
  };

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <DashboardSidebar alertCounts={mockAlertCounts} />
        <div className="flex-1 p-6">
          <h2 className="text-2xl font-bold mb-4">Main Dashboard Content</h2>
          <p className="text-muted-foreground">The sidebar navigation is fully functional with active states and alert counts.</p>
        </div>
      </div>
    </SidebarProvider>
  );
}