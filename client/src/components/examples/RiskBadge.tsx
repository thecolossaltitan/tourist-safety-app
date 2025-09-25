import RiskBadge from '../RiskBadge';

export default function RiskBadgeExample() {
  return (
    <div className="flex gap-4">
      <RiskBadge level="High" />
      <RiskBadge level="Medium" />
      <RiskBadge level="Low" />
    </div>
  );
}