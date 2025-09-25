import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import IncidentTable from '@/components/IncidentTable';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type IncidentLog } from '@shared/schema';
import { ClipboardList, TrendingUp, Clock, CheckCircle, BarChart3 } from 'lucide-react';

//todo: remove mock functionality - replace with real API calls
const mockIncidents: IncidentLog[] = [
  {
    id: "inc-001",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    touristId: "tourist-1",
    touristName: "John Smith",
    passportNumber: "US123456789",
    location: "Central District",
    emergencyType: "Medical",
    riskLevel: "High",
    alertSource: "User Report",
    actionTaken: "Ambulance dispatched",
    responseTeam: "Metro Ambulance Unit 5",
    dispatchTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    arrivalTime: new Date(Date.now() - 1.8 * 60 * 60 * 1000).toISOString(),
    resolutionStatus: "Resolved",
    notes: "Patient transported to Central General Hospital. Stable condition.",
    responseDuration: 12
  },
  {
    id: "inc-002",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    touristId: "tourist-2",
    touristName: "Maria Garcia",
    passportNumber: "ES987654321",
    location: "Old Town",
    emergencyType: "Security",
    riskLevel: "High",
    alertSource: "Anomaly Detection",
    actionTaken: "Police dispatched",
    responseTeam: "Central Police Unit 12",
    dispatchTime: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    arrivalTime: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    resolutionStatus: "In Progress",
    notes: "Officers on scene investigating suspicious activity.",
    responseDuration: 10
  },
  {
    id: "inc-003",
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    touristId: "tourist-3",
    touristName: "David Chen",
    passportNumber: "CA456789123",
    location: "Harbor District",
    emergencyType: "Lost",
    riskLevel: "Medium",
    alertSource: "User Report",
    actionTaken: "Police guidance provided",
    responseTeam: "Harbor Patrol Unit 3",
    dispatchTime: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    resolutionStatus: "Dispatched",
    notes: "Tourist located, providing directions to hotel."
  },
  {
    id: "inc-004",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    touristId: "tourist-4",
    touristName: "Sarah Johnson",
    passportNumber: "GB789123456",
    location: "Shopping District",
    emergencyType: "Other",
    riskLevel: "Low",
    alertSource: "Anomaly Detection",
    actionTaken: "Alert cleared - false positive",
    responseTeam: "N/A",
    dispatchTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    resolutionStatus: "Resolved",
    notes: "Tourist device malfunction caused false emergency signal.",
    responseDuration: 2
  }
];

//todo: remove mock functionality - replace with real analytics
const calculateMetrics = (incidents: IncidentLog[]) => {
  const resolved = incidents.filter(i => i.resolutionStatus === 'Resolved').length;
  const avgResponseTime = incidents
    .filter(i => i.responseDuration)
    .reduce((acc, i) => acc + (i.responseDuration || 0), 0) / 
    incidents.filter(i => i.responseDuration).length || 0;
  const highRiskCount = incidents.filter(i => i.riskLevel === 'High').length;
  const resolvedRate = incidents.length > 0 ? (resolved / incidents.length * 100) : 0;
  
  return {
    totalIncidents: incidents.length,
    resolved,
    avgResponseTime: Math.round(avgResponseTime),
    highRiskCount,
    resolvedRate: Math.round(resolvedRate)
  };
};

export default function IncidentReports() {
  // todo: replace with real API call
  const { data: incidents = [], isLoading } = useQuery({
    queryKey: ['/api/incidents'],
    queryFn: () => Promise.resolve(mockIncidents),
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const metrics = calculateMetrics(incidents);

  const handleExport = () => {
    console.log('Exporting incident reports...');
    // todo: implement real export functionality
    alert('Generating CSV export... Download will start shortly.');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <ClipboardList className="h-8 w-8 mx-auto mb-2 animate-spin" />
          <p>Loading incident reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 h-full overflow-y-auto" data-testid="page-incident-reports">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">Incident Reports</h2>
          <p className="text-muted-foreground">
            Complete logs and analytics for all emergency incidents
          </p>
        </div>
        
        {/* Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Total Incidents</span>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold">{metrics.totalIncidents}</div>
              <Badge variant="outline" className="text-xs mt-1">Last 24h</Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Resolved</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-green-600">{metrics.resolved}</div>
              <Badge variant="secondary" className="text-xs mt-1 bg-green-100 text-green-800">
                {metrics.resolvedRate}% rate
              </Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Avg Response</span>
                <Clock className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-blue-600">{metrics.avgResponseTime}m</div>
              <Badge variant="outline" className="text-xs mt-1">Average time</Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">High Risk</span>
                <TrendingUp className="h-4 w-4 text-red-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-red-600">{metrics.highRiskCount}</div>
              <Badge variant="destructive" className="text-xs mt-1">Critical cases</Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Success Rate</span>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl font-bold text-green-600">{metrics.resolvedRate}%</div>
              <Badge variant="secondary" className="text-xs mt-1 bg-green-100 text-green-800">
                Resolution rate
              </Badge>
            </CardContent>
          </Card>
        </div>
        
        {/* Incident Table */}
        <IncidentTable 
          incidents={incidents}
          onExport={handleExport}
        />
      </div>
    </div>
  );
}