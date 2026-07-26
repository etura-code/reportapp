import { useState } from 'react'
import { ReportTable } from './ReportTable'
import { ReportDetails } from './ReportDetails'

export const ReportsOverview = () => {
  const [selectedReport, setSelectedReport] = useState(null)

  return (
    <div className="flex items-start gap-6">
      <div className="flex-1">
        <ReportTable
          selectedId={selectedReport?.id}
          onSelectReport={setSelectedReport}
        />
      </div>
      <ReportDetails report={selectedReport} />
    </div>
  )
}