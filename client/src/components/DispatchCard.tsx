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
  Navigation,
  Hospital,
  Phone
} from "lucide-react";

interface DispatchSuggestion {
  type: 'hospital' | 'police' | 'fire' | 'shelter';
  name: string;
  distance: string;
  eta: string;
  route?: string;
  additionalInfo?: string;
}

interface DispatchCardProps {
  tourist: Tourist;
  suggestions: DispatchSuggestion[];
  onDispatch: (touristId: string, responseType: 'Ambulance' | 'Police' | 'Fire Brigade') => void;
  onContactTourist: (touristId: string) => void;
  className?: string;
}

export default function DispatchCard({ 
  tourist, 
  suggestions, 
  onDispatch, 
  onContactTourist,
  className 
}: DispatchCardProps) {
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'hospital': return Hospital;
      case 'police': return Shield;
      case 'fire': return Flame;
      case 'shelter': return MapPin;
      default: return MapPin;
    }
  };

  const getPrimaryAction = () => {
    if (!tourist.emergencyType) return null;
    
    switch (tourist.emergencyType) {
      case 'Medical':
        return {
          label: 'DISPATCH AMBULANCE',
          icon: Ambulance,
          variant: 'destructive' as const,
          action: () => onDispatch(tourist.id, 'Ambulance')
        };
      case 'Security':
        return {
          label: 'DISPATCH POLICE',
          icon: Shield,
          variant: 'default' as const,
          action: () => onDispatch(tourist.id, 'Police')
        };
      case 'Fire':
      case 'Natural Disaster':
        return {
          label: 'DISPATCH FIRE BRIGADE',
          icon: Flame,
          variant: 'secondary' as const,
          action: () => onDispatch(tourist.id, 'Fire Brigade')
        };
      default:
        return {
          label: 'DISPATCH POLICE',
          icon: Shield,
          variant: 'default' as const,
          action: () => onDispatch(tourist.id, 'Police')
        };
    }
  };

  const primaryAction = getPrimaryAction();

  return (
    <Card 
      className={`border-l-4 border-l-risk-high bg-gradient-to-r from-red-50 to-white dark:from-red-950/20 dark:to-background ${className || ''}`}
      data-testid={`card-dispatch-${tourist.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold" data-testid="text-tourist-name">
                {tourist.name}
              </span>
              <Badge variant="destructive" className="animate-pulse">
                HIGH PRIORITY
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm" data-testid="text-location">{tourist.currentDistrict}</span>
            </div>
          </div>
          <RiskBadge level={tourist.riskLevel} />
        </div>
        
        <div className="flex gap-2">
          {tourist.emergencyType && (
            <EmergencyTypeBadge type={tourist.emergencyType} />
          )}
          <Badge variant="outline" className="text-xs">
            {tourist.alertSource}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Emergency Suggestions */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Navigation className="h-4 w-4" />
            Automated Response Suggestions
          </h4>
          <div className="space-y-2">
            {suggestions.map((suggestion, index) => {
              const Icon = getSuggestionIcon(suggestion.type);
              return (
                <div key={index} className="bg-muted/50 rounded p-3 text-sm">
                  <div className="flex items-center gap-2 font-medium mb-1">
                    <Icon className="h-4 w-4" />
                    {suggestion.name}
                  </div>
                  <div className="text-muted-foreground text-xs space-y-1">
                    <div>Distance: {suggestion.distance} • ETA: {suggestion.eta}</div>
                    {suggestion.route && (
                      <div>Route: {suggestion.route}</div>
                    )}
                    {suggestion.additionalInfo && (
                      <div>{suggestion.additionalInfo}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {tourist.reportDescription && (
          <div className="bg-orange-50 dark:bg-orange-950/20 p-3 rounded">
            <h5 className="text-sm font-medium mb-1">Report Details:</h5>
            <p className="text-sm text-muted-foreground">{tourist.reportDescription}</p>
          </div>
        )}
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Alert Duration: {tourist.anomalyDuration}m</span>
          </div>
          <div>
            Last Update: {formatTime(tourist.lastLocationUpdate)}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4">
        <div className="flex gap-2 w-full">
          {primaryAction && (
            <Button
              variant={primaryAction.variant}
              size="default"
              onClick={primaryAction.action}
              className="flex-1 font-semibold"
              data-testid="button-primary-dispatch"
            >
              <primaryAction.icon className="h-4 w-4 mr-2" />
              {primaryAction.label}
            </Button>
          )}
          <Button
            variant="outline"
            size="default"
            onClick={() => onContactTourist(tourist.id)}
            data-testid="button-contact-tourist"
          >
            <Phone className="h-4 w-4 mr-2" />
            CONTACT
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}