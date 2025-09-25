import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import DispatchCard from '@/components/DispatchCard';
import { type Tourist } from '@shared/schema';
import { Badge } from '@/components/ui/badge';
import { Zap, AlertTriangle } from 'lucide-react';

//todo: remove mock functionality - replace with real API calls
const mockHighRiskTourists: Tourist[] = [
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
    alertSource: "User Report",
    reportDescription: "Experiencing chest pain and difficulty breathing",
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
    reportDescription: "Being followed and harassed by group of men",
    isActive: true
  }
];

//todo: remove mock functionality - replace with real suggestion engine
const generateSuggestions = (tourist: Tourist) => {
  switch (tourist.emergencyType) {
    case 'Medical':
      return [
        {
          type: 'hospital' as const,
          name: 'Central General Hospital',
          distance: '1.2 km',
          eta: '4 minutes',
          route: 'Main Street → Hospital Road',
          additionalInfo: 'Emergency department available 24/7, cardiac unit on standby'
        },
        {
          type: 'hospital' as const,
          name: 'City Medical Center',
          distance: '2.1 km',
          eta: '7 minutes',
          route: 'Central Ave → Medical Plaza',
          additionalInfo: 'Specialist cardiac care available, equipped for critical cases'
        }
      ];
    case 'Security':
      return [
        {
          type: 'police' as const,
          name: 'Central Police Station',
          distance: '0.8 km',
          eta: '3 minutes',
          route: 'Direct via Police Boulevard',
          additionalInfo: '2 units available for immediate dispatch'
        },
        {
          type: 'shelter' as const,
          name: 'Tourist Safety Center',
          distance: '0.5 km',
          eta: '2 minutes',
          route: 'Main Street → Safety Center',
          additionalInfo: 'Secure location with 24/7 security personnel'
        }
      ];
    default:
      return [];
  }
};

export default function EmergencyDispatch() {
  // todo: replace with real API call
  const { data: highRiskTourists = [], isLoading } = useQuery({
    queryKey: ['/api/tourists/high-risk'],
    queryFn: () => Promise.resolve(mockHighRiskTourists),
    refetchInterval: 3000, // More frequent updates for high priority
  });

  const handleDispatch = (touristId: string, responseType: 'Ambulance' | 'Police' | 'Fire Brigade') => {
    console.log(`Dispatching ${responseType} for tourist:`, touristId);
    // todo: implement real dispatch functionality
    alert(`${responseType} has been dispatched! ETA: 4-8 minutes`);
  };

  const handleContactTourist = (touristId: string) => {
    console.log('Contacting tourist:', touristId);
    // todo: implement real communication functionality
    alert(`Calling tourist ${touristId}... Connection established.`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Zap className="h-8 w-8 mx-auto mb-2 animate-spin" />
          <p>Loading high priority dispatch queue...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 h-full overflow-y-auto" data-testid="page-emergency-dispatch">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="h-8 w-8 text-primary" />
            <h2 className="text-2xl font-bold">Emergency Dispatch</h2>
            <Badge variant="destructive" className="animate-pulse">
              HIGH PRIORITY QUEUE
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Coordinating responses for {highRiskTourists.length} high-risk emergency cases
          </p>
        </div>
        
        <div className="space-y-6">
          {highRiskTourists.map((tourist) => (
            <DispatchCard
              key={tourist.id}
              tourist={tourist}
              suggestions={generateSuggestions(tourist)}
              onDispatch={handleDispatch}
              onContactTourist={handleContactTourist}
            />
          ))}
        </div>
        
        {highRiskTourists.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-green-50 dark:bg-green-950/20 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No High Priority Cases</h3>
            <p className="text-muted-foreground mb-4">
              All emergency situations are currently under control
            </p>
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
              All Systems Normal
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}