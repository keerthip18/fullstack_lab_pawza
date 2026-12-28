import Input from './Input.jsx'
import { inputStyle } from './inputStyle.js'

// The boxes for one address. Every name ends with the row's key, like city-3,
// so that two addresses never share a name.
function AddressFields({ row, number, errors, onRemove }) {
  const { key } = row

  return (
    <fieldset className="animate-rise rounded-2xl bg-page p-4 sm:p-5">
      <legend className="sr-only">Address {number}</legend>
      <div className="mb-4 flex items-center justify-between">
        <span aria-hidden="true" className="font-medium">
          Address {number}
        </span>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove address ${number}`}
          className="cursor-pointer rounded-full px-3 py-1 text-sm text-red-600 transition duration-300 hover:bg-red-600/10 active:scale-95"
        >
          Remove
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`address_type-${key}`} className="mb-1.5 block text-sm text-muted">
            Type
          </label>
          <select
            id={`address_type-${key}`}
            name={`address_type-${key}`}
            defaultValue={row.address_type ?? 'home'}
            className={inputStyle}
          >
            <option value="home">Home</option>
            <option value="billing">Billing</option>
            <option value="shipping">Shipping</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <Input label="Address line 1" name={`address_line1-${key}`} defaultValue={row.address_line1} maxLength={255} required errors={errors} />
        </div>
        <div className="sm:col-span-2">
          <Input label="Address line 2 (optional)" name={`address_line2-${key}`} defaultValue={row.address_line2} maxLength={255} errors={errors} />
        </div>
        <div className="sm:col-span-2">
          <Input label="City" name={`city-${key}`} defaultValue={row.city} maxLength={100} required errors={errors} />
        </div>
        <Input label="State (optional)" name={`state-${key}`} defaultValue={row.state} maxLength={100} errors={errors} />
        <Input label="Zip code (optional)" name={`zip_code-${key}`} defaultValue={row.zip_code} maxLength={20} errors={errors} />
      </div>
    </fieldset>
  )
}

export default AddressFields
