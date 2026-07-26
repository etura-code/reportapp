// components/DashboardHeader.tsx
import type { ReactNode } from "react"

interface DashboardHeaderProps {
  title: string
  subtitle?: string
  action?: ReactNode
}

export const DashboardHeader = ({ title, subtitle, action }: DashboardHeaderProps) => {
  return (
    <div className="my-8 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-400">Welcome back</p>
        <h1 className="text-2xl font-bold text-slate-100">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}