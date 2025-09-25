import MapComponent from '../MapComponent';
import { type Tourist } from '@shared/schema';

const sampleTourists: Tourist[] = [
  {
    id: "1",
    name: "John Smith",
    passportNumber: "US123456789",
    currentDistrict: "Central District",
    latitude: 23.7749,
    longitude: 90.3649,
    riskLevel: "High",
    emergencyType: "Medical",
    lastLocationUpdate: new Date().toISOString(),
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
    riskLevel: "Medium",
    emergencyType: "Lost",
    lastLocationUpdate: new Date().toISOString(),
    anomalyDuration: 8,
    alertSource: "User Report",
    isActive: true
  },
  {
    id: "3",
    name: "David Chen",
    passportNumber: "CA456789123",
    currentDistrict: "Harbor District",
    latitude: 23.7649,
    longitude: 90.3549,
    riskLevel: "Low",
    emergencyType: null,
    lastLocationUpdate: new Date().toISOString(),
    anomalyDuration: 0,
    alertSource: "Anomaly Detection",
    isActive: true
  }
];

export default function MapComponentExample() {
  const handleTouristSelect = (touristId: string) => {
    console.log('Selected tourist:', touristId);
  };

  return (
    <div className="h-96 w-full">
      <MapComponent
        tourists={sampleTourists}
        onTouristSelect={handleTouristSelect}
        selectedTouristId="1"
      />
    </div>
  );
}