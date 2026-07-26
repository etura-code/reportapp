import { Icon } from "@iconify/react"
import { Link } from "react-router-dom"
import { DashboardHeader } from "./components/dashboardHeadProps"
// import { StatsCard } from "../admin/components/StatsCard" // wire this back in once you're ready to render stats

export default function StaffDashboard() {
  return (
    <main>
      

      <section>

        <DashboardHeader
        title="Dashboard Overview"
        subtitle="Here's your team's activity"
        action={
          <Link
            to="/upload"
            className="flex items-center gap-2 rounded-lg bg-green-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-600"
          >
            <Icon icon="solar:upload-minimalistic-bold" className="text-lg" />
            <span>Upload Report</span>
          </Link>
        }
      />
      </section>


        <section>
          
        </section>


    </main>
  )
}