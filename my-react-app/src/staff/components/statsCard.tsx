import { Icon } from "@iconify/react";

const colorStyles: Record<StatColor, { bg: string; text: string }> = {
  amber: { bg: "bg-amber-50", text: "text-amber-600" },
  blue:  { bg: "bg-blue-50",  text: "text-blue-600"  },
  green: { bg: "bg-green-50", text: "text-green-600" },
  red:   { bg: "bg-red-50",   text: "text-red-600"   },
};

export const StatsCard = ({ title, value, change, color, icon }: StatsCardProps) => {
  const isPositive = change.trim().startsWith("+");
  const { bg, text } = colorStyles[color];

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="mt-1 text-2xl font-semibold text-gray-900">
          {value.toLocaleString()}
        </p>
        <p className={`mt-1 text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
          {change} <span className="font-normal text-gray-400">vs last period</span>
        </p>
      </div>
      <div className={`flex h-11 w-11 items-center justify-center rounded-full ${bg}`}>
        <Icon icon={icon} className={`h-5 w-5 ${text}`} />
      </div>
    </div>
  );
};