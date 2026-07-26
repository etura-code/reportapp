import React, { useState } from 'react'

import { ChevronDown, Check, MessageSquare, Send } from 'lucide-react'

const ASSIGNEES = [
  { value: 'coo', label: 'COO' },
  { value: 'ceo', label: 'CEO' },
  { value: 'hr-manager', label: 'HR Manager' },
  { value: 'sales-rep', label: 'Sales Rep' },
]

const STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'escalated', label: 'Escalated' },
]

const INITIAL_COMMENTS = [
  {
    id: 1,
    name: 'HR Manager',
    role: 'Supervisor',
    date: 'May 20, 2024',
    text: 'Good work. Ensure all pending items are followed up.',
    accent: 'bg-indigo-500',
  },
]

function Select({ id, label, options, value, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          className="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-9 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>
    </div>
  )
}

export const Actions = () => {
  const [assignTo, setAssignTo] = useState(ASSIGNEES[0].value)
  const [status, setStatus] = useState(STATUSES[0].value)
  const [updated, setUpdated] = useState(false)

  const [comments, setComments] = useState(INITIAL_COMMENTS)
  const [draft, setDraft] = useState('')

  const handleUpdate = (e) => {
    e.preventDefault()
    // wire assignTo / status up to your update mutation here
    setUpdated(true)
    setTimeout(() => setUpdated(false), 2000)
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setComments((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        name: 'You',
        role: 'Reviewer',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        text,
        accent: 'bg-slate-500',
      },
    ])
    setDraft('')
  }

  return (
    <div className="mx-auto max-w-xl space-y-6 p-6 font-sans">
      {/* Assign & status */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">Actions</p>
        <h2 className="mb-5 text-lg font-bold text-slate-900">Assign &amp; update status</h2>

        <form onSubmit={handleUpdate} className="space-y-5">
          <Select
            id="assign-to"
            label="Assign to"
            options={ASSIGNEES}
            value={assignTo}
            onChange={(e) => setAssignTo(e.target.value)}
          />
          <Select
            id="status"
            label="Status"
            options={STATUSES}
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          />

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <Check className="h-4 w-4" />
              Update
            </button>
            {updated && <span className="text-sm font-medium text-emerald-600">Saved</span>}
          </div>
        </form>
      </section>

      {/* Comments */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">Comments</p>
        <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
          <MessageSquare className="h-5 w-5 text-slate-400" />
          Comments panel
        </h2>

        <ul className="mb-6 space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="flex gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${c.accent}`}
              >
                {c.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="flex-1 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800">{c.name}</span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600">
                      {c.role}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{c.date}</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddComment} className="border-t border-slate-100 pt-5">
          <label htmlFor="comment" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Add a comment
          </label>
          <textarea
            id="comment"
            name="comment"
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write your comment..."
            className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <Send className="h-3.5 w-3.5" />
              Post comment
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default Actions