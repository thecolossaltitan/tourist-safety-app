import DispatchCard from '../DispatchCard';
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
  alertSource: "User Report",
  reportDescription: "Experiencing chest pain and difficulty breathing",
  isActive: true
};

const sampleSuggestions = [
  {
    type: 'hospital' as const,
    name: 'Central General Hospital',
    distance: '1.2 km',
    eta: '4 minutes',
    route: 'Main Street → Hospital Road',
    additionalInfo: 'Emergency department available 24/7'
  },
  {
    type: 'hospital' as const,
    name: 'City Medical Center',
    distance: '2.1 km',
    eta: '7 minutes',
    route: 'Central Ave → Medical Plaza',
    additionalInfo: 'Cardiac specialist on duty'
  }
];

export default function DispatchCardExample() {
  const handleDispatch = (touristId: string, responseType: 'Ambulance' | 'Police' | 'Fire Brigade') => {
    console.log(`Dispatching ${responseType} for tourist:`, touristId);
  };
  
  const handleContactTourist = (touristId: string) => {
    console.log('Contacting tourist:', touristId);
  };

  return (
    <div className="max-w-2xl">
      <DispatchCard
        tourist={sampleTourist}
        suggestions={sampleSuggestions}
        onDispatch={handleDispatch}
        onContactTourist={handleContactTourist}
      />
    </div>
  );
}