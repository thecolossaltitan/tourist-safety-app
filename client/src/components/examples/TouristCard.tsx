import TouristCard from '../TouristCard';
import { type Tourist } from '@shared/schema';

const sampleTourist: Tourist = {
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
};

export default function TouristCardExample() {
  const handleSendAmbulance = (touristId: string) => {
    console.log('Send ambulance for tourist:', touristId);
  };
  
  const handleDispatchPolice = (touristId: string) => {
    console.log('Dispatch police for tourist:', touristId);
  };
  
  const handleSendFireBrigade = (touristId: string) => {
    console.log('Send fire brigade for tourist:', touristId);
  };

  return (
    <div className="w-80">
      <TouristCard
        tourist={sampleTourist}
        onSendAmbulance={handleSendAmbulance}
        onDispatchPolice={handleDispatchPolice}
        onSendFireBrigade={handleSendFireBrigade}
      />
    </div>
  );
}