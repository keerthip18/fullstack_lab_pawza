import { useState, useSyncExternalStore } from 'react'
import { clearCalls, getCalls, subscribe } from './api.js'

function isError(call) {
  return call.state === 'failed' || call.status >= 400
}

function formatTime(ms) {
  return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`
}

// Adds line breaks and spaces to JSON. Anything else, like an HTML error page,
// is shown as it is.
function formatJson(text) {
  try {
    return JSON.stringify(JSON.parse(text), null, 2)
  } catch {
    return text
  }
}

function ApiPanel() {
  // Redraws this panel every time a call starts or finishes.
  const calls = useSyncExternalStore(subscribe, getCalls)

  const times = calls.filter((call) => call.duration !== null).map((call) => call.duration)
  const average = times.reduce((total, time) => total + time, 0) / times.length

  return (
    <aside
      aria-label="API activity"
      className="api-panel fixed inset-x-0 bottom-0 z-20 flex h-[55vh] animate-panel flex-col border-t border-black/10 bg-white shadow-card lg:top-14 lg:left-auto lg:h-auto lg:w-96 lg:border-t-0 lg:border-l"
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <h2 className="text-xl font-semibold">API activity</h2>
        <button
          type="button"
          onClick={clearCalls}
          className="cursor-pointer rounded-full bg-page px-4 py-1.5 text-sm font-medium transition duration-300 hover:bg-black/10 active:scale-95"
        >
          Clear
        </button>
      </div>

      <dl className="grid grid-cols-4 gap-2 px-5 py-4 lg:grid-cols-2">
        <Stat label="Calls" value={calls.length} />
        <Stat label="Errors" value={calls.filter(isError).length} />
        <Stat label="Average" value={times.length ? formatTime(average) : '-'} />
        <Stat label="Slowest" value={times.length ? formatTime(Math.max(...times)) : '-'} />
      </dl>

      <ul className="flex-1 overflow-y-auto border-t border-black/5 px-5">
        {calls.length === 0 && <li className="py-4 text-muted">No calls yet.</li>}
        {/* The newest call is always first in the list. */}
        {calls.map((call, index) => (
          <CallRow key={call.id} call={call} isLatest={index === 0} />
        ))}
      </ul>

      <p className="border-t border-black/5 px-5 py-3 text-sm text-muted">
        For the SQL queries behind each call,{' '}
        <a
          href="http://127.0.0.1:8000/silk/requests/"
          target="_blank"
          rel="noreferrer"
          className="text-link hover:underline"
        >
          open Silk
        </a>
      </p>
    </aside>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-page px-3 py-2.5 lg:px-4 lg:py-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-lg font-semibold whitespace-nowrap lg:text-2xl">{value}</dd>
    </div>
  )
}

function CallRow({ call, isLatest }) {
  const [open, setOpen] = useState(false)

  let result = call.status
  if (call.state === 'waiting') result = 'Waiting'
  if (call.state === 'failed') result = 'Failed'

  let color = 'text-green-700'
  if (call.state === 'waiting') color = 'text-muted'
  if (isError(call)) color = 'text-red-600'

  let noResponse = 'The response was empty.'
  if (call.responseBody === null) noResponse = 'Waiting for the response...'
  if (call.state === 'failed') noResponse = 'No response came back.'

  return (
    <li className="animate-rise border-b border-black/5 py-1.5 last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`group -mx-2 flex w-[calc(100%+1rem)] cursor-pointer items-center gap-2 rounded-xl p-2 text-left transition-colors duration-500 ${
          isLatest ? 'animate-flash bg-link/10 hover:bg-link/15' : 'hover:bg-page'
        }`}
      >
        <span
          aria-hidden="true"
          className="text-muted transition-transform duration-300 ease-smooth group-aria-expanded:rotate-90"
        >
          ›
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex justify-between gap-3">
            <span className="min-w-0 truncate">
              <span className="font-semibold">{call.method}</span> {call.path}
            </span>
            <span className={`shrink-0 font-medium ${color}`}>{result}</span>
          </span>
          <span className="flex justify-between text-sm text-muted tabular-nums">
            <span>
              {call.startedAt.toLocaleTimeString()}
              {isLatest && <span className="ml-2 font-medium text-link">Latest</span>}
            </span>
            <span>{call.duration !== null && formatTime(call.duration)}</span>
          </span>
        </span>
      </button>

      {open && (
        <div className="mt-2 mb-1 animate-rise space-y-3">
          <Body title="Request" text={call.requestBody} emptyMessage="Nothing was sent." />
          <Body title="Response" text={call.responseBody} emptyMessage={noResponse} />
        </div>
      )}
    </li>
  )
}

function Body({ title, text, emptyMessage }) {
  return (
    <div>
      <h3 className="mb-1 text-sm font-medium">{title}</h3>
      {text ? (
        // tabIndex lets keyboard users scroll the box.
        <pre
          tabIndex={0}
          aria-label={title}
          className="max-h-72 overflow-auto rounded-xl bg-page p-3 font-mono text-xs leading-relaxed tracking-normal"
        >
          {formatJson(text)}
        </pre>
      ) : (
        <p className="text-sm text-muted">{emptyMessage}</p>
      )}
    </div>
  )
}

export default ApiPanel
