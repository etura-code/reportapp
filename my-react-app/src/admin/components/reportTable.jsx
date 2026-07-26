import React from 'react'
import { FileText } from 'lucide-react'
import { submittedReports } from '../data'

import { priorityStyles, statusStyles } from './reportStyles'

export const ReportTable = ({ selectedId, onSelectReport }) => {
  // A single listener lives on <tbody>, not one per row. Whatever cell
  // gets clicked, we walk up to the nearest <tr data-id> to find out
  // which report fired it.
  const selectFromEvent = (event) => {
    const row = event.target.closest('tr[data-id]')
    if (!row) return // click missed a row, e.g. it hit the header
    const report = submittedReports.find((r) => String(r.id) === row.dataset.id)
    if (report) onSelectReport?.(report)
  }

  const handleKeyDown = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    selectFromEvent(event)
  }

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* header bar */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Submitted Reports</h2>
          <p className="text-xs text-slate-500 mt-0.5">{submittedReports.length} total</p>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">ID</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Staff Name</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Report Type</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Priority</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Status</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Assigned To</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Date Submitted</th>
            </tr>
          </thead>

          {/* one delegated listener for the whole body */}
          <tbody
            className="divide-y divide-slate-100"
            onClick={selectFromEvent}
            onKeyDown={handleKeyDown}
          >
            {submittedReports.map((report, index) => {
              const rowId = report.id ?? index
              const isSelected = String(rowId) === String(selectedId)
              return (
                <tr
                  key={rowId}
                  data-id={rowId}
                  tabIndex={0}
                  aria-selected={isSelected}
                  className={`cursor-pointer outline-none transition-colors hover:bg-slate-50/70 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-300 ${
                    isSelected ? 'bg-slate-50' : ''
                  }`}
                >
                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                    {report.id ?? index + 1}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-slate-700">{report.staffName}</span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <FileText className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-slate-900">{report.reportTitle}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles(report.reportPriority)}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {report.reportPriority}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles(report.statusOfReport)}`}>
                      {report.statusOfReport}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-slate-600">{report.assignedStaff}</td>

                  <td className="whitespace-nowrap px-6 py-4 text-slate-500">{report.dateSubmitted}</td>
                </tr>
              )
            })}

            {submittedReports.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center text-sm text-slate-400">
                  No reports have been submitted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}