import { Badge } from "@/components/ui/badge";
import { type EmergencyType } from "@shared/schema";
import { 
  Heart, 
  Shield, 
  Flame, 
  AlertTriangle, 
  MapPin, 
  HelpCircle 
} from "lucide-react";

interface EmergencyTypeBadgeProps {
  type: EmergencyType;
  className?: string;
}

export default function EmergencyTypeBadge({ type, className }: EmergencyTypeBadgeProps) {
  const getEmergencyConfig = (type: EmergencyType) => {
    switch (type) {
      case "Medical":
        return {
          icon: Heart,
          color: "bg-emergency-medical text-white",
          label: "Medical"
        };
      case "Security":
        return {
          icon: Shield,
          color: "bg-emergency-security text-white",
          label: "Security"
        };
      case "Fire":
        return {
          icon: Flame,
          color: "bg-emergency-fire text-white",
          label: "Fire"
        };
      case "Natural Disaster":
        return {
          icon: AlertTriangle,
          color: "bg-emergency-disaster text-white",
          label: "Natural Disaster"
        };
      case "Lost":
        return {
          icon: MapPin,
          color: "bg-emergency-lost text-white",
          label: "Lost"
        };
      case "Other":
        return {
          icon: HelpCircle,
          color: "bg-emergency-other text-white",
          label: "Other"
        };
      default:
        return {
          icon: HelpCircle,
          color: "bg-muted text-muted-foreground",
          label: "Unknown"
        };
    }
  };

  const config = getEmergencyConfig(type);
  const Icon = config.icon;

  return (
    <Badge 
      className={`${config.color} flex items-center gap-1 ${className || ''}`}
      data-testid={`badge-emergency-${type.toLowerCase().replace(' ', '-')}`}
    >
      <Icon className="h-3 w-3" />
      {config.label}
    </Badge>
  );
}