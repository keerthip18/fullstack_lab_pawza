import { useState } from 'react'
import { apiFetch } from './api.js'
import { formatAddress } from './formatAddress.js'
import { formatPrice } from './formatPrice.js'
import Input from './Input.jsx'
import { inputStyle } from './inputStyle.js'
import Modal from './Modal.jsx'
import { ORDER_STATUSES } from './orderStatuses.js'
import ProductPicker from './ProductPicker.jsx'

// Django's errors can be text, lists or objects inside each other. This finds
// every message in them, however deep it is.
function findMessages(errors) {
  if (typeof errors === 'string') return [errors]
  return Object.values(errors ?? {}).flatMap(findMessages)
}

// Like the other forms: with an order it edits, without one it adds.
function OrderForm({ order, nextNumber, customers, products, onSaved, onClose }) {
  const isEditing = Boolean(order)
  const title = isEditing ? 'Edit order' : 'Add order'

  // The addresses to choose from depend on the customer, so it is kept in state.
  const [customerId, setCustomerId] = useState(order?.customer ?? '')
  const addresses = customers.find((customer) => customer.id === customerId)?.addresses ?? []
  const defaultAddress =
    order && order.customer === customerId ? order.shipping_address : addresses[0]?.id

  // One item per product in the order.
  const [items, setItems] = useState(order?.items ?? [])
  const total = items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0)

  const [saving, setSaving] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState(null)

  function addItem(product) {
    // Django keeps the original price of a product that was already in the order.
    const old = order?.items.find((item) => item.product === product.id)
    const item = {
      product: product.id,
      product_name: product.product_name,
      unit_price: old?.unit_price ?? product.price,
      quantity: 1,
    }
    setItems((current) => [...current, item])
    setError(null)
  }

  function changeQuantity(productId, quantity) {
    setItems((current) =>
      current.map((item) => (item.product === productId ? { ...item, quantity } : item)),
    )
  }

  function removeItem(productId) {
    setItems((current) => current.filter((item) => item.product !== productId))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)

    if (items.length === 0) {
      setError('Add at least one product.')
      return
    }

    const data = {
      order_number: values.get('order_number'),
      customer: customerId,
      // An empty choice becomes null, which means no address.
      shipping_address: Number(values.get('shipping_address')) || null,
      order_status: values.get('order_status'),
      // No prices here: Django sets them, and works out the total.
      items: items.map((item) => ({ product: item.product, quantity: Number(item.quantity) })),
    }

    setSaving(true)
    setFieldErrors({})
    setError(null)

    try {
      const path = isEditing ? `/orders/${order.id}/` : '/orders/'
      const response = await apiFetch(path, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        // Don't send cookies, for the same reason as in CustomerForm.
        credentials: 'omit',
      })

      if (response.status === 400) {
        // The order number shows its own message. The rest go at the bottom.
        const { order_number, ...others } = await response.json()
        setFieldErrors({ order_number })
        const messages = findMessages(others)
        if (messages.length > 0) setError(messages.join(' '))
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

  // Products that can still be added: active, and not in the order yet.
  const available = products.filter(
    (product) => product.is_active && !items.some((item) => item.product === product.id),
  )

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Order number" name="order_number" defaultValue={order?.order_number ?? nextNumber} maxLength={50} required errors={fieldErrors} />
          <Select label="Status" name="order_status" defaultValue={order?.order_status ?? 'pending'}>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status[0].toUpperCase() + status.slice(1)}
              </option>
            ))}
          </Select>
        </div>

        <Select
          label="Customer"
          name="customer"
          required
          value={customerId}
          onChange={(event) => setCustomerId(Number(event.target.value))}
        >
          <option value="" disabled>
            Choose a customer
          </option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.first_name} {customer.last_name}
            </option>
          ))}
        </Select>

        {/* key starts this box again when the customer changes. */}
        <Select key={customerId} label="Ship to" name="shipping_address" defaultValue={defaultAddress ?? ''}>
          <option value="">No shipping address</option>
          {addresses.map((address) => (
            <option key={address.id} value={address.id}>
              {formatAddress(address)}
            </option>
          ))}
        </Select>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Items</h3>
          {items.length > 0 && (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.product} className="animate-rise rounded-2xl bg-page p-4">
                  <div className="flex justify-between gap-4">
                    <span className="font-medium">{item.product_name}</span>
                    <span className="tabular-nums">{formatPrice(item.quantity * item.unit_price)}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <input
                      type="number"
                      min="1"
                      max="9999"
                      step="1"
                      required
                      value={item.quantity}
                      onChange={(event) => changeQuantity(item.product, event.target.value)}
                      aria-label={`Quantity of ${item.product_name}`}
                      className={`${inputStyle} max-w-24`}
                    />
                    <span className="text-sm text-muted">× {formatPrice(item.unit_price)}</span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product)}
                      aria-label={`Remove ${item.product_name}`}
                      className="ml-auto cursor-pointer rounded-full px-3 py-1 text-sm text-red-600 transition duration-300 hover:bg-red-600/10 active:scale-95"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <ProductPicker products={available} onPick={addItem} />
          <p className="flex justify-between px-4 text-xl font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </p>
        </div>

        {error && (
          <p role="alert" className="text-red-600">
            Could not save the order. {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full cursor-pointer rounded-full bg-link px-6 py-3 font-medium text-white transition duration-300 hover:brightness-110 active:scale-[0.98] disabled:cursor-default disabled:opacity-50"
        >
          {saving ? 'Saving...' : isEditing ? 'Save changes' : 'Add order'}
        </button>
      </form>
    </Modal>
  )
}

function Select({ label, name, children, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      <select id={name} name={name} className={inputStyle} {...props}>
        {children}
      </select>
    </div>
  )
}

export default OrderForm
