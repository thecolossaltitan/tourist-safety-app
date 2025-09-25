import { Badge } from "@/components/ui/badge";
import { type RiskLevel } from "@shared/schema";

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
}

export default function RiskBadge({ level, className }: RiskBadgeProps) {
  const getVariantClass = (level: RiskLevel) => {
    switch (level) {
      case "High":
        return "bg-risk-high text-white border-risk-high";
      case "Medium":
        return "bg-risk-medium text-white border-risk-medium";
      case "Low":
        return "bg-risk-low text-white border-risk-low";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Badge 
      className={`${getVariantClass(level)} ${className || ''}`}
      data-testid={`badge-risk-${level.toLowerCase()}`}
    >
      {level} Risk
    </Badge>
  );
}