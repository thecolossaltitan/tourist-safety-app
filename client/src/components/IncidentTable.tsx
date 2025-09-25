import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type IncidentLog } from "@shared/schema";
import RiskBadge from "./RiskBadge";
import EmergencyTypeBadge from "./EmergencyTypeBadge";
import { Search, Filter, Calendar, Download } from "lucide-react";
import { useState } from "react";

interface IncidentTableProps {
  incidents: IncidentLog[];
  onExport?: () => void;
  className?: string;
}

export default function IncidentTable({ incidents, onExport, className }: IncidentTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [emergencyFilter, setEmergencyFilter] = useState<string>('all');

  const formatDateTime = (isoString: string) => {
    return new Date(isoString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (minutes: number | undefined) => {
    if (!minutes) return 'N/A';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Resolved</Badge>;
      case 'In Progress':
        return <Badge variant="default" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">In Progress</Badge>;
      case 'Dispatched':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300">Dispatched</Badge>;
      case 'Pending':
        return <Badge variant="outline">Pending</Badge>;
      case 'Cancelled':
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.touristName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.passportNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || incident.resolutionStatus.toLowerCase() === statusFilter.toLowerCase();
    const matchesEmergency = emergencyFilter === 'all' || incident.emergencyType.toLowerCase() === emergencyFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesEmergency;
  });

  return (
    <Card className={className} data-testid="component-incident-table">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Incident Reports</h3>
            <p className="text-sm text-muted-foreground">
              {filteredIncidents.length} of {incidents.length} incidents
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={onExport}
            className="flex items-center gap-2"
            data-testid="button-export-incidents"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
        
        {/* Filters */}
        <div className="flex gap-4 mt-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by name, passport, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-incidents"
              />
            </div>
          </div>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40" data-testid="select-status-filter">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="in progress">In Progress</SelectItem>
              <SelectItem value="dispatched">Dispatched</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={emergencyFilter} onValueChange={setEmergencyFilter}>
            <SelectTrigger className="w-40" data-testid="select-emergency-filter">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="medical">Medical</SelectItem>
              <SelectItem value="security">Security</SelectItem>
              <SelectItem value="fire">Fire</SelectItem>
              <SelectItem value="natural disaster">Natural Disaster</SelectItem>
              <SelectItem value="lost">Lost</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Incident ID</TableHead>
                <TableHead>Tourist Info</TableHead>
                <TableHead>Emergency</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Action Taken</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Response Time</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIncidents.map((incident) => (
                <TableRow 
                  key={incident.id} 
                  className="hover-elevate cursor-pointer"
                  data-testid={`row-incident-${incident.id}`}
                >
                  <TableCell className="font-mono text-xs">
                    #{incident.id.slice(0, 8)}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium text-sm">{incident.touristName}</div>
                      <div className="text-xs text-muted-foreground">{incident.passportNumber}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <EmergencyTypeBadge type={incident.emergencyType} />
                      <RiskBadge level={incident.riskLevel} className="text-xs" />
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{incident.location}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {incident.alertSource}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{incident.actionTaken}</TableCell>
                  <TableCell>
                    {getStatusBadge(incident.resolutionStatus)}
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatDuration(incident.responseDuration)}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatDateTime(incident.timestamp)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredIncidents.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-8 w-8 mx-auto mb-2" />
              <p>No incidents found matching your criteria</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}