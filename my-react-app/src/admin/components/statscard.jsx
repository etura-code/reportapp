import { Icon } from "@iconify/react";

export default function StatsCard({
  title,
  value,
  change,
  icon,
}) {
  return (
    <div className="rounded-lg bg-amber-900/10 p-5">
      <Icon icon={icon} />

      <h3>{title}</h3>
      <h1>{value}</h1>
      <span>{change}</span>
    </div>
  );
}