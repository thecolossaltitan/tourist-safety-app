import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  FileText,
  Zap,
  MapPin,
  ClipboardList,
  Settings,
  Shield,
  Users
} from "lucide-react";
import { Link, useLocation } from "wouter";

interface SidebarItem {
  title: string;
  url: string;
  icon: any;
  badge?: {
    count: number;
    variant: 'destructive' | 'default' | 'secondary';
  };
}

interface DashboardSidebarProps {
  alertCounts?: {
    anomalyAlerts: number;
    reports: number;
    highRiskDispatch: number;
  };
}

export default function DashboardSidebar({ alertCounts }: DashboardSidebarProps) {
  const [location] = useLocation();

  const menuItems: SidebarItem[] = [
    {
      title: "Anomaly Alerts",
      url: "/anomaly-alerts",
      icon: AlertTriangle,
      badge: alertCounts?.anomalyAlerts ? {
        count: alertCounts.anomalyAlerts,
        variant: 'destructive'
      } : undefined
    },
    {
      title: "Reports",
      url: "/reports",
      icon: FileText,
      badge: alertCounts?.reports ? {
        count: alertCounts.reports,
        variant: 'default'
      } : undefined
    },
    {
      title: "Emergency Dispatch",
      url: "/emergency-dispatch",
      icon: Zap,
      badge: alertCounts?.highRiskDispatch ? {
        count: alertCounts.highRiskDispatch,
        variant: 'destructive'
      } : undefined
    },
    {
      title: "Geofence Zones",
      url: "/geofence-zones",
      icon: MapPin,
    },
    {
      title: "Incident Reports",
      url: "/incident-reports",
      icon: ClipboardList,
    },
    {
      title: "System Settings",
      url: "/system-settings",
      icon: Settings,
    },
  ];

  return (
    <Sidebar data-testid="sidebar-dashboard">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-4 py-6">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-sidebar-foreground">Police Dashboard</h2>
            <p className="text-xs text-sidebar-foreground/70">Tourist Safety System</p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70 font-medium px-4">
            Emergency Response
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.slice(0, 3).map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      className={`group transition-all duration-200 ${
                        isActive 
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-l-primary' 
                          : 'hover-elevate'
                      }`}
                      data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}
                    >
                      <Link href={item.url} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium">{item.title}</span>
                        </div>
                        {item.badge && (
                          <Badge 
                            variant={item.badge.variant}
                            className="text-xs px-2 py-1 min-w-[1.5rem] h-5 flex items-center justify-center"
                          >
                            {item.badge.count}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70 font-medium px-4">
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.slice(3).map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      className={`group transition-all duration-200 ${
                        isActive 
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-l-primary' 
                          : 'hover-elevate'
                      }`}
                      data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}
                    >
                      <Link href={item.url} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <item.icon className="h-4 w-4" />
                          <span className="font-medium">{item.title}</span>
                        </div>
                        {item.badge && (
                          <Badge 
                            variant={item.badge.variant}
                            className="text-xs px-2 py-1 min-w-[1.5rem] h-5 flex items-center justify-center"
                          >
                            {item.badge.count}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="border-t border-sidebar-border">
        <div className="p-4">
          <div className="flex items-center gap-2 text-xs text-sidebar-foreground/70">
            <Users className="h-4 w-4" />
            <span>Officer Dashboard v1.0</span>
          </div>
          <div className="text-xs text-sidebar-foreground/50 mt-1">
            National Tourist Safety System
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}