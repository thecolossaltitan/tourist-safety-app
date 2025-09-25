import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Tourist } from "@shared/schema";
import RiskBadge from "./RiskBadge";
import EmergencyTypeBadge from "./EmergencyTypeBadge";
import { 
  Ambulance, 
  Shield, 
  Flame, 
  Clock, 
  MapPin, 
  User, 
  CreditCard 
} from "lucide-react";

interface TouristCardProps {
  tourist: Tourist;
  onSendAmbulance: (touristId: string) => void;
  onDispatchPolice: (touristId: string) => void;
  onSendFireBrigade: (touristId: string) => void;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function TouristCard({ 
  tourist, 
  onSendAmbulance, 
  onDispatchPolice, 
  onSendFireBrigade,
  isSelected,
  onClick 
}: TouristCardProps) {
  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card 
      className={`hover-elevate cursor-pointer transition-all duration-200 ${
        isSelected ? 'ring-2 ring-primary' : ''
      } ${
        tourist.riskLevel === 'High' ? 'border-l-4 border-l-risk-high' :
        tourist.riskLevel === 'Medium' ? 'border-l-4 border-l-risk-medium' :
        'border-l-4 border-l-risk-low'
      }`}
      onClick={onClick}
      data-testid={`card-tourist-${tourist.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold text-sm" data-testid="text-tourist-name">
                {tourist.name}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CreditCard className="h-3 w-3" />
              <span data-testid="text-passport-number">{tourist.passportNumber}</span>
            </div>
          </div>
          <RiskBadge level={tourist.riskLevel} />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3 py-0">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span data-testid="text-location">{tourist.currentDistrict}</span>
        </div>
        
        {tourist.emergencyType && (
          <EmergencyTypeBadge type={tourist.emergencyType} />
        )}
        
        {tourist.reportDescription && (
          <div className="text-sm text-muted-foreground bg-muted p-2 rounded">
            {tourist.reportDescription}
          </div>
        )}
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Duration: {formatDuration(tourist.anomalyDuration)}</span>
          </div>
          <div>
            Last update: {formatTime(tourist.lastLocationUpdate)}
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <Badge variant="outline" className="text-xs">
            {tourist.alertSource}
          </Badge>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4">
        <div className="flex gap-2 w-full">
          <Button
            variant="destructive"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSendAmbulance(tourist.id);
            }}
            className="flex-1 text-xs"
            data-testid="button-send-ambulance"
          >
            <Ambulance className="h-3 w-3 mr-1" />
            AMBULANCE
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDispatchPolice(tourist.id);
            }}
            className="flex-1 text-xs"
            data-testid="button-dispatch-police"
          >
            <Shield className="h-3 w-3 mr-1" />
            POLICE
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onSendFireBrigade(tourist.id);
            }}
            className="flex-1 text-xs bg-orange-600 hover:bg-orange-700 text-white"
            data-testid="button-send-firebrigade"
          >
            <Flame className="h-3 w-3 mr-1" />
            FIRE
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}