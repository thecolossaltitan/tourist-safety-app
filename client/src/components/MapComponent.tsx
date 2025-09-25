import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Tourist } from "@shared/schema";
import { MapPin, Navigation } from "lucide-react";
import { useState } from "react";

interface MapComponentProps {
  tourists: Tourist[];
  selectedTouristId?: string;
  onTouristSelect: (touristId: string) => void;
  geofenceZones?: any[];
  className?: string;
}

export default function MapComponent({ 
  tourists, 
  selectedTouristId, 
  onTouristSelect,
  geofenceZones = [],
  className 
}: MapComponentProps) {
  const [hoveredTourist, setHoveredTourist] = useState<string | null>(null);

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'High': return 'text-risk-high';
      case 'Medium': return 'text-risk-medium';
      case 'Low': return 'text-risk-low';
      default: return 'text-gray-500';
    }
  };

  const getMarkerPosition = (tourist: Tourist, index: number) => {
    // Simulate different positions on the map
    const baseX = 20 + (index % 5) * 15;
    const baseY = 20 + Math.floor(index / 5) * 20;
    return { x: baseX, y: baseY };
  };

  return (
    <Card className={`relative ${className || ''}`} data-testid="component-map">
      <div className="h-full w-full bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg overflow-hidden">
        {/* Map Grid Background */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        
        {/* District Labels */}
        <div className="absolute inset-0 p-4">
          <div className="absolute top-4 left-4">
            <Badge variant="outline" className="bg-white/80 dark:bg-black/80">
              Central District
            </Badge>
          </div>
          <div className="absolute top-4 right-4">
            <Badge variant="outline" className="bg-white/80 dark:bg-black/80">
              Old Town
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4">
            <Badge variant="outline" className="bg-white/80 dark:bg-black/80">
              Harbor District
            </Badge>
          </div>
          <div className="absolute bottom-4 right-4">
            <Badge variant="outline" className="bg-white/80 dark:bg-black/80">
              Shopping District
            </Badge>
          </div>
        </div>

        {/* Geofence Zones (placeholder) */}
        {geofenceZones.map((zone, index) => (
          <div 
            key={zone.id || index}
            className="absolute border-2 border-dashed border-red-400 bg-red-100/20 dark:bg-red-900/20 rounded"
            style={{
              left: `${30 + index * 15}%`,
              top: `${40 + index * 10}%`,
              width: '12%',
              height: '15%'
            }}
          >
            <div className="text-xs text-red-600 dark:text-red-400 font-medium p-1">
              Restricted
            </div>
          </div>
        ))}
        
        {/* Tourist Markers */}
        {tourists.map((tourist, index) => {
          const position = getMarkerPosition(tourist, index);
          const isSelected = tourist.id === selectedTouristId;
          const isHovered = tourist.id === hoveredTourist;
          
          return (
            <div
              key={tourist.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 z-10 ${
                isSelected ? 'scale-125 z-20' : isHovered ? 'scale-110' : ''
              }`}
              style={{ 
                left: `${position.x}%`, 
                top: `${position.y}%` 
              }}
              onClick={() => onTouristSelect(tourist.id)}
              onMouseEnter={() => setHoveredTourist(tourist.id)}
              onMouseLeave={() => setHoveredTourist(null)}
              data-testid={`marker-tourist-${tourist.id}`}
            >
              <div className={`relative`}>
                <MapPin 
                  className={`h-8 w-8 drop-shadow-lg ${
                    getRiskColor(tourist.riskLevel)
                  } ${isSelected ? 'animate-pulse' : ''}`}
                  fill="currentColor"
                />
                
                {/* Tooltip on hover */}
                {(isHovered || isSelected) && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-30">
                    <Card className="p-2 bg-white dark:bg-black shadow-lg border">
                      <div className="text-xs whitespace-nowrap">
                        <div className="font-medium">{tourist.name}</div>
                        <div className="text-muted-foreground">{tourist.currentDistrict}</div>
                        {tourist.emergencyType && (
                          <Badge className={`mt-1 text-xs ${getRiskColor(tourist.riskLevel)} border-current`} variant="outline">
                            {tourist.emergencyType}
                          </Badge>
                        )}
                      </div>
                    </Card>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        
        {/* Map Controls */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-white/90 dark:bg-black/90 flex items-center gap-1">
              <Navigation className="h-3 w-3" />
              Map View
            </Badge>
          </div>
        </div>
        
        {/* Legend */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <Card className="p-2 bg-white/90 dark:bg-black/90">
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-risk-high" fill="currentColor" />
                <span>High Risk</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-risk-medium" fill="currentColor" />
                <span>Medium Risk</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-risk-low" fill="currentColor" />
                <span>Low Risk</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </Card>
  );
}