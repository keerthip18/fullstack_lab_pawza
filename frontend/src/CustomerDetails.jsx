import { useEffect, useState } from 'react'
import { apiFetch } from './api.js'
import Modal from './Modal.jsx'

function CustomerDetails({ customerId, onClose }) {
  const [customer, setCustomer] = useState(null)
  const [error, setError] = useState(null)

  // [customerId] means: run this again if customerId changes.
  useEffect(() => {
    async function loadCustomer() {
      try {
        const response = await apiFetch(`/customers/${customerId}/`)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        setCustomer(await response.json())
      } catch (err) {
        setError(err.message)
      }
    }

    loadCustomer()
  }, [customerId])

  return (
    <Modal title="Customer details" onClose={onClose}>
      {error && <p className="text-red-600">Could not load customer. {error}</p>}
      {!customer && !error && <p className="text-muted">Loading...</p>}
      {customer && <CustomerInfo customer={customer} />}
    </Modal>
  )
}

function CustomerInfo({ customer }) {
  const { profile, addresses } = customer

  return (
    <div className="animate-rise">
      <dl className="space-y-2">
        <Field label="Name" value={`${customer.first_name} ${customer.last_name}`} />
        <Field label="Email" value={customer.email} />
        <Field label="Phone" value={customer.phone_number} />
        <Field label="Active" value={customer.is_active ? 'Yes' : 'No'} />
      </dl>

      <h3 className="mt-8 mb-3 text-xl font-semibold">Profile</h3>
      {profile ? (
        <dl className="space-y-2">
          <Field label="Date of birth" value={profile.date_of_birth} />
          {/* preferences can hold any keys, so show each one it has. */}
          {Object.entries(profile.preferences ?? {}).map(([name, value]) => (
            <Field key={name} label={name} value={formatPreference(value)} />
          ))}
        </dl>
      ) : (
        <p className="text-muted">No profile.</p>
      )}

      <h3 className="mt-8 mb-3 text-xl font-semibold">Addresses</h3>
      {addresses.length === 0 && <p className="text-muted">No addresses.</p>}
      <ul className="space-y-3">
        {addresses.map((address) => (
          <li key={address.id} className="rounded-2xl bg-page p-4">
            <p className="text-sm text-muted capitalize">{address.address_type}</p>
            <p>
              {/* filter(Boolean) skips the empty parts. */}
              {[
                address.address_line1,
                address.address_line2,
                address.city,
                address.state,
                address.zip_code,
              ]
                .filter(Boolean)
                .join(', ')}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Field({ label, value }) {
  return (
    <div className="flex gap-3">
      <dt className="w-32 shrink-0 text-muted first-letter:uppercase">{label}</dt>
      <dd className="min-w-0 break-words">{value || '-'}</dd>
    </div>
  )
}

function formatPreference(value) {
  if (Array.isArray(value)) return value.join(', ')
  return typeof value === 'string' ? value : JSON.stringify(value)
}

export default CustomerDetails
