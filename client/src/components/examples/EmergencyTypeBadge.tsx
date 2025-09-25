import EmergencyTypeBadge from '../EmergencyTypeBadge';

export default function EmergencyTypeBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <EmergencyTypeBadge type="Medical" />
      <EmergencyTypeBadge type="Security" />
      <EmergencyTypeBadge type="Fire" />
      <EmergencyTypeBadge type="Natural Disaster" />
      <EmergencyTypeBadge type="Lost" />
      <EmergencyTypeBadge type="Other" />
    </div>
  );
}