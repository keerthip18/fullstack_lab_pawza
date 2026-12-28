import { useState } from 'react'
import { apiFetch } from './api.js'
import Modal from './Modal.jsx'

function DeleteCustomer({ customer, onDeleted, onClose }) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)

  async function handleDelete(event) {
    const dialog = event.currentTarget.closest('dialog')
    setDeleting(true)
    setError(null)

    try {
      const response = await apiFetch(`/customers/${customer.id}/`, {
        method: 'DELETE',
        // Don't send cookies, for the same reason as in CustomerForm.
        credentials: 'omit',
      })
      // 404 means the customer is already gone, which is what we wanted.
      if (!response.ok && response.status !== 404) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      onDeleted(customer.id)
      dialog.close()
    } catch (err) {
      setError(err.message)
      setDeleting(false)
    }
  }

  return (
    <Modal title="Are you sure?" onClose={onClose} compact>
      <p>
        This deletes{' '}
        <strong className="font-semibold">
          {customer.first_name} {customer.last_name}
        </strong>{' '}
        ({customer.email}), along with their profile and addresses. You can&apos;t undo this.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-red-600">
          Could not delete the customer. {error}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row-reverse">
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="cursor-pointer rounded-full bg-red-600 px-6 py-3 font-medium text-white transition duration-300 hover:bg-red-700 active:scale-[0.98] disabled:cursor-default disabled:opacity-50 sm:flex-1"
        >
          {deleting ? 'Deleting...' : 'Delete customer'}
        </button>
        <button
          type="button"
          onClick={(event) => event.currentTarget.closest('dialog').close()}
          className="cursor-pointer rounded-full bg-page px-6 py-3 font-medium transition duration-300 hover:bg-black/10 active:scale-[0.98] sm:flex-1"
        >
          Keep customer
        </button>
      </div>
    </Modal>
  )
}

export default DeleteCustomer
