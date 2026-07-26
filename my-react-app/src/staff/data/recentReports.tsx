



type StatColor = "amber" | "blue" | "green" | "red";

interface StatsCardProps {
  title: string;
  value: number;
  change: string;
  color: StatColor;
  icon: string;
}

export const reportStats = [
  { title: "Total Reports", value: 128, change: "+12%", color: "amber", icon: "mdi:file-document-outline" },
  { title: "Pending Reports", value: 46, change: "+8%", color: "blue", icon: "mdi:clock-outline" },
  { title: "Resolved Reports", value: 70, change: "+18%", color: "green", icon: "mdi:check-circle-outline" },
  { title: "Rejected Reports", value: 12, change: "-4%", color: "red", icon: "mdi:close-circle-outline" },
] satisfies StatsCardProps[];