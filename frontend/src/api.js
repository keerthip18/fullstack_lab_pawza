// Every call to the backend goes through apiFetch, so it can be recorded here
// and shown in ApiPanel.

const MAX_CALLS = 100

// Newest first. Each change makes a new list, so React can tell it changed.
let calls = []
const listeners = new Set()
let lastId = 0

function setCalls(newCalls) {
  calls = newCalls
  listeners.forEach((listener) => listener())
}

export function getCalls() {
  return calls
}

export function clearCalls() {
  setCalls([])
}

// React gives us a function to run whenever the list changes.
export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Works like fetch, but takes the Django path, such as '/customers/'.
export async function apiFetch(path, options = {}) {
  lastId += 1
  const id = lastId
  const call = {
    id,
    method: options.method ?? 'GET',
    path,
    startedAt: new Date(),
    state: 'waiting', // then 'done', or 'failed' when there was no response
    status: null,
    duration: null,
    requestBody: options.body ?? '', // the JSON text we sent
    responseBody: null, // the JSON text we got back, null until it arrives
  }
  setCalls([call, ...calls].slice(0, MAX_CALLS))

  const start = performance.now()
  function update(changes) {
    setCalls(calls.map((old) => (old.id === id ? { ...old, ...changes } : old)))
  }

  try {
    const response = await fetch(`/api${path}`, options)
    update({ state: 'done', status: response.status, duration: performance.now() - start })
    // A response can be read only once, so read a copy and leave the original
    // for the component that made the call.
    response
      .clone()
      .text()
      .then((responseBody) => update({ responseBody }))
      .catch(() => update({ responseBody: '' }))
    return response
  } catch (err) {
    update({ state: 'failed', duration: performance.now() - start })
    throw err
  }
}

// For the common case: get some data, or throw if the request was refused.
export async function loadJson(path) {
  const response = await apiFetch(path)
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
  return response.json()
}
