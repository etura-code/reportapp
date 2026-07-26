import { useState } from "react";
import { AlertTriangle, Circle, Clock, CheckCircle2 } from "lucide-react";
import { submittedReports } from '../data'
import Actions from "../components/actions";
import { Modal } from "../components/modal";


const priorityBadge = {
  High: "bg-red-50 text-red-700 ring-red-600/20",
  Medium: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Low: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

const ReportDetails = ({ report }) => {
  if (!report) {
    return (
      <aside className="w-96 shrink-0 rounded-2xl border border-slate-200 p-6 text-sm text-slate-400">
        Select a report from the table to see its details.
      </aside>
    );
  }

  return (
    <aside className="w-96 shrink-0 rounded-2xl border border-slate-200 p-6">
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
          priorityBadge[report.reportPriority] ?? priorityBadge.Low
        }`}
      >
        <AlertTriangle className="h-3 w-3" />
        {report.reportPriority} priority
      </span>

      <h2 className="mt-3 text-xl font-bold text-slate-800">{report.reportTitle}</h2>

      <dl className="mt-4 space-y-2 border-y border-slate-100 py-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-500">Reported by</dt>
          <dd className="font-medium text-slate-700">{report.staffName}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Date submitted</dt>
          <dd className="font-medium text-slate-700">{report.dateSubmitted}</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">{report.description}</p>
    </aside>
  );
};

// ---------------------------------------------------------------------------
// ReportsTable.jsx — new. ONE click listener lives on <tbody>, not one per
// row. Clicks bubble up from whatever cell was clicked; we walk up to the
// nearest <tr data-id> to work out which report fired it.
// ---------------------------------------------------------------------------
const statusIcon = { Pending: Circle, "In Progress": Clock, Resolved: CheckCircle2 };
const statusColor = {
  Pending: "text-slate-400",
  "In Progress": "text-blue-500",
  Resolved: "text-emerald-500",
};

const ReportsTable = ({ reports, selectedId, onSelectReport }) => {
  const selectFromEvent = (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row) return; // click missed a row, e.g. landed on the header
    const report = reports.find((r) => r.id === Number(row.dataset.id));
    if (report) onSelectReport(report);
  };

  const handleClick = (event) => selectFromEvent(event);

  const handleKeyDown = (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    selectFromEvent(event);
  };

  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
          <th className="py-3 pr-4 font-medium">Report</th>
          <th className="py-3 pr-4 font-medium">Department</th>
          <th className="py-3 pr-4 font-medium">Priority</th>
          <th className="py-3 pr-4 font-medium">Status</th>
          <th className="py-3 pr-4 font-medium">Submitted</th>
        </tr>
      </thead>

      {/* Single event listener for the whole table, via delegation */}
      <tbody onClick={handleClick} onKeyDown={handleKeyDown}>
        {reports.map((report) => {
          const StatusIcon = statusIcon[report.statusOfReport] ?? Circle;
          const isSelected = report.id === selectedId;
          return (
            <tr
              key={report.id}
              data-id={report.id}
              tabIndex={0}
              aria-selected={isSelected}
              className={`cursor-pointer border-b border-slate-100 outline-none last:border-0 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-slate-300 ${
                isSelected ? "bg-slate-100" : ""
              }`}
            >
              <td className="py-3 pr-4 font-medium text-slate-800">{report.reportTitle}</td>
              <td className="py-3 pr-4 text-slate-500">{report.department}</td>
              <td className="py-3 pr-4">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                    priorityBadge[report.reportPriority] ?? priorityBadge.Low
                  }`}
                >
                  {report.reportPriority}
                </span>
              </td>
              <td className="py-3 pr-4">
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${statusColor[report.statusOfReport]}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                  {report.statusOfReport}
                </span>
              </td>
              <td className="py-3 pr-4 text-slate-400">{report.dateSubmitted}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

// ---------------------------------------------------------------------------
// App.jsx — holds the one piece of state both components share
// ---------------------------------------------------------------------------
export default function Reports() {
  const [selectedReport, setSelectedReport] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">Submitted Reports</h1>
      <div className="flex items-start gap-6">
        <div className="flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2">
          <ReportsTable
            reports={submittedReports}
            selectedId={selectedReport?.id}
            onSelectReport={setSelectedReport}
          />
        </div>
        <ReportDetails report={selectedReport} />
      </div>

        <Actions />

        <Modal />
    </div>




  );
}