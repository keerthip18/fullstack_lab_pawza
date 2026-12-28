import { useRef, useState } from 'react'
import { apiFetch } from './api.js'
import AddressFields from './AddressFields.jsx'
import Input from './Input.jsx'
import Modal from './Modal.jsx'

const ADDRESS_FIELDS = ['address_type', 'address_line1', 'address_line2', 'city', 'state', 'zip_code']

// Keep only the id and the fields we edit, and leave out created_at and so on.
function pickAddressFields(address) {
  return {
    id: address.id,
    ...Object.fromEntries(ADDRESS_FIELDS.map((field) => [field, address[field]])),
  }
}

// Django reports address errors in the same order we sent them. Rename each one
// to match its input: { city: [...] } for the row with key 3 becomes city-3.
function nameAddressErrors(addressErrors, rows) {
  const named = {}
  rows.forEach((row, index) => {
    for (const [field, messages] of Object.entries(addressErrors[index] ?? {})) {
      named[`${field}-${row.key}`] = messages
    }
  })
  return named
}

// One form for both jobs: with a customer it edits, without one it adds.
function CustomerForm({ customer, onSaved, onClose }) {
  const isEditing = Boolean(customer)
  const title = isEditing ? 'Edit customer' : 'Add customer'
  const oldPreferences = customer?.profile?.preferences ?? {}
  // [] around a single value lets concat handle both a list and plain text.
  const oldHobbies = [].concat(oldPreferences.hobbies ?? [])

  // One item per address on screen. key tells the rows apart, even new ones
  // that have no id yet.
  const [rows, setRows] = useState(() =>
    (customer?.addresses ?? []).map((address) => ({ ...address, key: address.id })),
  )
  const newRowCount = useRef(0)

  const [saving, setSaving] = useState(false)
  // Messages from Django for each field, like { email: ['Enter a valid email.'] }
  const [fieldErrors, setFieldErrors] = useState({})
  // A message for anything else, such as the server being down.
  const [error, setError] = useState(null)

  function addRow() {
    newRowCount.current += 1
    const key = `new${newRowCount.current}`
    setRows((current) => [...current, { key }])
  }

  function removeRow(key) {
    setRows((current) => current.filter((row) => row.key !== key))
  }

  async function handleSubmit(event) {
    // Stop the browser from reloading the page, which is what forms do by default.
    event.preventDefault()
    const form = event.currentTarget
    // FormData reads every input by its name.
    const values = new FormData(form)

    const data = {
      first_name: values.get('first_name'),
      last_name: values.get('last_name'),
      email: values.get('email'),
      phone_number: values.get('phone_number'),
      is_active: values.get('is_active') === 'on',
    }
    // "hiking, cooking" becomes ['hiking', 'cooking'].
    const hobbies = values
      .get('hobbies')
      .split(',')
      .map((hobby) => hobby.trim())
      .filter(Boolean)
    // Start from the old preferences, so anything besides hobbies is kept.
    const preferences = { ...oldPreferences }
    if (hobbies.length > 0) preferences.hobbies = hobbies
    else delete preferences.hobbies

    // The profile is optional, so only send it when something is filled in, or
    // when the customer already has one. null clears a date that was removed.
    const dateOfBirth = values.get('date_of_birth') || null
    if (dateOfBirth || hobbies.length > 0 || customer?.profile) {
      data.profile = { date_of_birth: dateOfBirth, preferences }
    }

    // Django removes any address missing from the list, so send all of them,
    // and only when something changed. The id tells Django which one to update.
    // A new address has no id, and JSON leaves out undefined values.
    const addresses = rows.map((row) => ({
      id: row.id,
      ...Object.fromEntries(
        ADDRESS_FIELDS.map((field) => [field, values.get(`${field}-${row.key}`)]),
      ),
    }))
    const oldAddresses = (customer?.addresses ?? []).map(pickAddressFields)
    if (JSON.stringify(addresses) !== JSON.stringify(oldAddresses)) {
      data.addresses = addresses
    }

    setSaving(true)
    setFieldErrors({})
    setError(null)

    try {
      // PATCH changes only what we send, so anything we leave out is kept.
      const path = isEditing ? `/customers/${customer.id}/` : '/customers/'
      const response = await apiFetch(path, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        // Don't send cookies. If you are logged in to Django admin, its cookie
        // would make Django ask for a CSRF token.
        credentials: 'omit',
      })

      // 400 means Django checked the data and found a problem.
      if (response.status === 400) {
        const { profile, addresses: addressErrors = [], ...errors } = await response.json()
        if (typeof addressErrors[0] === 'string') {
          // A message about the whole list, not about one box.
          setError(addressErrors.join(' '))
        }
        setFieldErrors({ ...errors, ...profile, ...nameAddressErrors(addressErrors, rows) })
        return
      }
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      onSaved(await response.json())
      form.closest('dialog').close()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="First name" name="first_name" defaultValue={customer?.first_name} maxLength={100} required errors={fieldErrors} />
          <Input label="Last name" name="last_name" defaultValue={customer?.last_name} maxLength={100} required errors={fieldErrors} />
        </div>
        <Input label="Email" name="email" type="email" defaultValue={customer?.email} maxLength={254} required errors={fieldErrors} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Phone (optional)" name="phone_number" type="tel" defaultValue={customer?.phone_number} maxLength={20} errors={fieldErrors} />
          <Input label="Date of birth (optional)" name="date_of_birth" type="date" defaultValue={customer?.profile?.date_of_birth} errors={fieldErrors} />
        </div>

        <Input label="Hobbies (optional, separate with commas)" name="hobbies" defaultValue={oldHobbies.join(', ')} errors={fieldErrors} />

        <label className="flex w-fit cursor-pointer items-center gap-3">
          <input type="checkbox" name="is_active" defaultChecked={customer?.is_active ?? true} className="size-5 accent-link" />
          Active customer
        </label>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Addresses</h3>
          {rows.map((row, index) => (
            <AddressFields
              key={row.key}
              row={row}
              number={index + 1}
              errors={fieldErrors}
              onRemove={() => removeRow(row.key)}
            />
          ))}
          <button
            type="button"
            onClick={addRow}
            className="cursor-pointer rounded-full bg-page px-5 py-2.5 font-medium text-link transition duration-300 hover:bg-black/10 active:scale-95"
          >
            {rows.length === 0 ? 'Add address' : 'Add another address'}
          </button>
        </div>

        {error && (
          <p role="alert" className="text-red-600">
            Could not save the customer. {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full cursor-pointer rounded-full bg-link px-6 py-3 font-medium text-white transition duration-300 hover:brightness-110 active:scale-[0.98] disabled:cursor-default disabled:opacity-50"
        >
          {saving ? 'Saving...' : isEditing ? 'Save changes' : 'Add customer'}
        </button>
      </form>
    </Modal>
  )
}

export default CustomerForm
