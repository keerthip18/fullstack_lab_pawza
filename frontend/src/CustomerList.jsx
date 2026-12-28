import { useEffect, useState } from 'react'
import { apiFetch } from './api.js'
import CustomerDetails from './CustomerDetails.jsx'
import CustomerForm from './CustomerForm.jsx'
import DeleteCustomer from './DeleteCustomer.jsx'
import { DeleteIcon, EditIcon, ViewIcon } from './Icons.jsx'

function CustomerList() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // The id of the customer shown in the modal. null means it is closed.
  const [selectedId, setSelectedId] = useState(null)
  const [adding, setAdding] = useState(false)
  // The customer being edited. null means the edit form is closed.
  const [editing, setEditing] = useState(null)
  // The customer we are asking "Are you sure?" about.
  const [deleting, setDeleting] = useState(null)

  // The empty [] means: run this once, when the component first appears.
  useEffect(() => {
    async function loadCustomers() {
      try {
        const response = await apiFetch('/customers/')
        // fetch does not throw on a 404 or 500, so check it ourselves.
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        setCustomers(await response.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadCustomers()
  }, [])

  if (loading) return <p className="text-muted">Loading customers...</p>
  if (error) return <p className="text-red-600">Could not load customers. {error}</p>

  // Put the new customer at the end of the table, without loading the list again.
  function handleAdded(customer) {
    setCustomers((current) => [...current, customer])
  }

  // Swap the old version of the customer for the new one, and keep the rest.
  function handleEdited(customer) {
    setCustomers((current) => current.map((old) => (old.id === customer.id ? customer : old)))
  }

  // Keep every customer except the deleted one.
  function handleDeleted(customerId) {
    setCustomers((current) => current.filter((customer) => customer.id !== customerId))
  }

  return (
    <>
      <div className="mb-6 flex animate-rise justify-end">
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="cursor-pointer rounded-full bg-link px-5 py-2.5 font-medium text-white transition duration-300 hover:brightness-110 active:scale-95"
        >
          Add customer
        </button>
      </div>

      {customers.length === 0 ? (
        <p className="text-muted">No customers yet.</p>
      ) : (
        <div className="animate-rise overflow-x-auto rounded-card bg-white p-3 shadow-card [animation-delay:100ms] sm:p-5">
          <table className="w-full text-left">
            <thead className="text-sm text-muted">
              <tr>
                <th className="px-2 py-3 sm:px-4 font-medium">First name</th>
                <th className="px-2 py-3 sm:px-4 font-medium">Last name</th>
                <th className="px-2 py-3 sm:px-4 font-medium">Active</th>
                <th className="px-2 py-3 sm:px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer, index) => (
                <tr
                  key={customer.id}
                  className="animate-rise border-t border-black/5 transition-colors duration-300 hover:bg-page"
                  // Each row starts a little after the one above it, up to 0.6s.
                  style={{ animationDelay: `${Math.min(150 + index * 50, 600)}ms` }}
                >
                  <td className="px-2 py-4 sm:px-4 font-semibold">{customer.first_name}</td>
                  <td className="px-2 py-4 sm:px-4">{customer.last_name}</td>
                  <td className="px-2 py-4 sm:px-4">
                    {customer.is_active ? (
                      <span className="text-green-700">Yes</span>
                    ) : (
                      <span className="text-muted">No</span>
                    )}
                  </td>
                  <td className="px-2 py-4 sm:px-4">
                    {/* The negative margin lines the icons up with the column heading. */}
                    <div className="-my-2 -ml-1.5 flex sm:-ml-2 sm:gap-1">
                      <IconButton
                        title="View"
                        label={`View ${customer.first_name} ${customer.last_name}`}
                        onClick={() => setSelectedId(customer.id)}
                      >
                        <ViewIcon />
                      </IconButton>
                      <IconButton
                        title="Edit"
                        label={`Edit ${customer.first_name} ${customer.last_name}`}
                        onClick={() => setEditing(customer)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        title="Delete"
                        label={`Delete ${customer.first_name} ${customer.last_name}`}
                        onClick={() => setDeleting(customer)}
                        danger
                      >
                        <DeleteIcon />
                      </IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {adding && <CustomerForm onSaved={handleAdded} onClose={() => setAdding(false)} />}

      {editing && (
        <CustomerForm
          key={editing.id}
          customer={editing}
          onSaved={handleEdited}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <DeleteCustomer
          key={deleting.id}
          customer={deleting}
          onDeleted={handleDeleted}
          onClose={() => setDeleting(null)}
        />
      )}

      {/* key makes React build a fresh modal for each customer. */}
      {selectedId !== null && (
        <CustomerDetails
          key={selectedId}
          customerId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  )
}

// title is the tooltip. label tells screen readers which customer it is for.
function IconButton({ title, label, onClick, danger = false, children }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={label}
      onClick={onClick}
      className={`cursor-pointer rounded-full p-1.5 transition duration-300 active:scale-90 sm:p-2 ${
        danger ? 'text-red-600 hover:bg-red-600/10' : 'text-link hover:bg-link/10'
      }`}
    >
      {children}
    </button>
  )
}

export default CustomerList
