import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import TouristCard from '@/components/TouristCard';
import MapComponent from '@/components/MapComponent';
import { type Tourist } from '@shared/schema';
import { AlertTriangle } from 'lucide-react';

//todo: remove mock functionality - replace with real API calls
const mockTourists: Tourist[] = [
  {
    id: "1",
    name: "John Smith",
    passportNumber: "US123456789",
    currentDistrict: "Central District",
    latitude: 23.7749,
    longitude: 90.3649,
    riskLevel: "High",
    emergencyType: "Medical",
    lastLocationUpdate: new Date(Date.now() - 15 * 60000).toISOString(),
    anomalyDuration: 15,
    alertSource: "Anomaly Detection",
    isActive: true
  },
  {
    id: "2",
    name: "Maria Garcia",
    passportNumber: "ES987654321",
    currentDistrict: "Old Town",
    latitude: 23.7849,
    longitude: 90.3749,
    riskLevel: "High",
    emergencyType: "Security",
    lastLocationUpdate: new Date(Date.now() - 8 * 60000).toISOString(),
    anomalyDuration: 8,
    alertSource: "User Report",
    reportDescription: "Being followed by suspicious individuals",
    isActive: true
  },
  {
    id: "3",
    name: "David Chen",
    passportNumber: "CA456789123",
    currentDistrict: "Harbor District",
    latitude: 23.7649,
    longitude: 90.3549,
    riskLevel: "Medium",
    emergencyType: "Lost",
    lastLocationUpdate: new Date(Date.now() - 45 * 60000).toISOString(),
    anomalyDuration: 45,
    alertSource: "Anomaly Detection",
    isActive: true
  }
];

export default function AnomalyAlerts() {
  const [selectedTouristId, setSelectedTouristId] = useState<string | null>(null);

  // todo: replace with real API call
  const { data: tourists = [], isLoading } = useQuery({
    queryKey: ['/api/tourists/alerts'],
    queryFn: () => Promise.resolve(mockTourists),
    refetchInterval: 5000, // Simulate real-time updates
  });

  const handleSendAmbulance = (touristId: string) => {
    console.log('Sending ambulance for tourist:', touristId);
    // todo: implement real dispatch functionality
    alert(`Ambulance dispatched for tourist ${touristId}`);
  };

  const handleDispatchPolice = (touristId: string) => {
    console.log('Dispatching police for tourist:', touristId);
    // todo: implement real dispatch functionality
    alert(`Police dispatched for tourist ${touristId}`);
  };

  const handleSendFireBrigade = (touristId: string) => {
    console.log('Sending fire brigade for tourist:', touristId);
    // todo: implement real dispatch functionality
    alert(`Fire brigade dispatched for tourist ${touristId}`);
  };

  const handleTouristSelect = (touristId: string) => {
    setSelectedTouristId(touristId);
  };

  const handleTouristCardClick = (touristId: string) => {
    setSelectedTouristId(touristId);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <AlertTriangle className="h-8 w-8 mx-auto mb-2 animate-spin" />
          <p>Loading anomaly alerts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full" data-testid="page-anomaly-alerts">
      {/* Left Panel - Tourist List */}
      <div className="w-2/5 p-6 border-r border-border overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Anomaly Alerts</h2>
          <p className="text-muted-foreground">
            {tourists.length} tourists with potential emergencies detected
          </p>
        </div>
        
        <div className="space-y-4">
          {tourists.map((tourist) => (
            <TouristCard
              key={tourist.id}
              tourist={tourist}
              onSendAmbulance={handleSendAmbulance}
              onDispatchPolice={handleDispatchPolice}
              onSendFireBrigade={handleSendFireBrigade}
              isSelected={tourist.id === selectedTouristId}
              onClick={() => handleTouristCardClick(tourist.id)}
            />
          ))}
        </div>
        
        {tourists.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
            <p>No active anomaly alerts</p>
            <p className="text-sm">All tourists are currently safe</p>
          </div>
        )}
      </div>
      
      {/* Right Panel - Map */}
      <div className="flex-1 p-6">
        <div className="h-full">
          <MapComponent
            tourists={tourists}
            selectedTouristId={selectedTouristId || undefined}
            onTouristSelect={handleTouristSelect}
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
}