import IncidentTable from '../IncidentTable';
import { type IncidentLog } from '@shared/schema';

const sampleIncidents: IncidentLog[] = [
  {
    id: "inc-001",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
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
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(), // 45 minutes ago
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
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(), // 20 minutes ago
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
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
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

export default function IncidentTableExample() {
  const handleExport = () => {
    console.log('Exporting incident reports...');
  };

  return (
    <div className="w-full">
      <IncidentTable 
        incidents={sampleIncidents}
        onExport={handleExport}
      />
    </div>
  );
}