import { useState } from 'react'
import { apiFetch } from './api.js'
import Modal from './Modal.jsx'

// Asks "Are you sure?" before deleting anything. noun is what it is, such as
// "customer", path is the API address, and children is the explanation.
function ConfirmDelete({ noun, path, children, onDeleted, onClose }) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)

  async function handleDelete(event) {
    const dialog = event.currentTarget.closest('dialog')
    setDeleting(true)
    setError(null)

    try {
      const response = await apiFetch(path, {
        method: 'DELETE',
        // Don't send cookies, for the same reason as in CustomerForm.
        credentials: 'omit',
      })
      // 404 means it is already gone, which is what we wanted.
      if (!response.ok && response.status !== 404) {
        // Django explains some refusals in "detail", such as a customer with orders.
        const body = await response.json().catch(() => null)
        throw new Error(body?.detail ?? `Request failed with status ${response.status}`)
      }

      onDeleted()
      dialog.close()
    } catch (err) {
      setError(err.message)
      setDeleting(false)
    }
  }

  return (
    <Modal title="Are you sure?" onClose={onClose} compact>
      <p>{children}</p>

      {error && (
        <p role="alert" className="mt-4 text-red-600">
          Could not delete the {noun}. {error}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row-reverse">
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="cursor-pointer rounded-full bg-red-600 px-6 py-3 font-medium text-white transition duration-300 hover:bg-red-700 active:scale-[0.98] disabled:cursor-default disabled:opacity-50 sm:flex-1"
        >
          {deleting ? 'Deleting...' : `Delete ${noun}`}
        </button>
        <button
          type="button"
          onClick={(event) => event.currentTarget.closest('dialog').close()}
          className="cursor-pointer rounded-full bg-page px-6 py-3 font-medium transition duration-300 hover:bg-black/10 active:scale-[0.98] sm:flex-1"
        >
          Keep {noun}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDelete
