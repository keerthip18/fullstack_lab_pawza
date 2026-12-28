import { useState } from 'react'
import { apiFetch, loadJson } from './api.js'
import { MAX_QUANTITY } from './cart.js'
import { findMessages } from './findMessages.js'
import { formatAddress } from './formatAddress.js'
import { formatPrice } from './formatPrice.js'
import { getNextNumber } from './getNextNumber.js'
import Modal from './Modal.jsx'
import ProductImage from './ProductImage.jsx'
import Select from './Select.jsx'

// The cart, and the form that turns it into an order.
function CartModal({ items, customers, onChangeQuantity, onOrdered, onClose }) {
  const [customerId, setCustomerId] = useState('')
  const addresses = customers.find((customer) => customer.id === customerId)?.addresses ?? []

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  // The order Django sent back. Once it is set, we show the thank you message.
  const [order, setOrder] = useState(null)

  const total = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0)

  async function handleSubmit(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)

    setSaving(true)
    setError(null)

    try {
      // Load the orders now, not earlier, so the next number is up to date.
      const orders = await loadJson('/orders/')
      const response = await apiFetch('/orders/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_number: getNextNumber(orders),
          customer: customerId,
          shipping_address: Number(values.get('shipping_address')) || null,
          // No prices here: Django sets them, and works out the total.
          items: items.map((item) => ({ product: item.product.id, quantity: item.quantity })),
        }),
        // Don't send cookies, for the same reason as in CustomerForm.
        credentials: 'omit',
      })

      if (response.status === 400) {
        setError(findMessages(await response.json()).join(' '))
        return
      }
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setOrder(await response.json())
      onOrdered()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (order) {
    return (
      <Modal title="Order placed" onClose={onClose}>
        <div role="status" className="animate-rise py-6 text-center">
          <img src="/milo.svg" alt="" className="mx-auto size-28" />
          <p className="mt-4 text-2xl font-semibold">Thank you!</p>
          <p className="mt-2 text-muted">
            Order {order.order_number} for {formatPrice(order.total_amount)} is saved as pending.
          </p>
          <a href="#orders" className="mt-6 inline-block text-link hover:underline">
            See all orders
          </a>
        </div>
      </Modal>
    )
  }

  if (items.length === 0) {
    return (
      <Modal title="Cart" onClose={onClose}>
        <p className="text-muted">Your cart is empty. Add something you like first.</p>
      </Modal>
    )
  }

  return (
    <Modal title="Cart" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {/* A disabled fieldset disables everything inside it, so the cart can't
            change while the order is being sent. */}
        <fieldset disabled={saving} className="min-w-0 space-y-5">
          <ul className="space-y-3">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex gap-4 rounded-2xl bg-page p-4">
                <ProductImage name={product.product_name} className="size-20 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-4">
                    <span className="font-medium">{product.product_name}</span>
                    <span className="tabular-nums">{formatPrice(quantity * product.price)}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1">
                    <StepButton
                      label={`One less ${product.product_name}`}
                      disabled={quantity <= 1}
                      onClick={() => onChangeQuantity(product.id, quantity - 1)}
                    >
                      −
                    </StepButton>
                    <span className="w-8 text-center tabular-nums">{quantity}</span>
                    <StepButton
                      label={`One more ${product.product_name}`}
                      disabled={quantity >= MAX_QUANTITY}
                      onClick={() => onChangeQuantity(product.id, quantity + 1)}
                    >
                      +
                    </StepButton>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(product.id, 0)}
                      aria-label={`Remove ${product.product_name}`}
                      className="ml-auto cursor-pointer rounded-full px-3 py-1 text-sm text-red-600 transition duration-300 hover:bg-red-600/10 active:scale-95"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="flex justify-between px-4 text-xl font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </p>

          <Select
            label="Who is buying?"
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
          <Select key={customerId} label="Ship to" name="shipping_address" defaultValue={addresses[0]?.id ?? ''}>
            <option value="">No shipping address</option>
            {addresses.map((address) => (
              <option key={address.id} value={address.id}>
                {formatAddress(address)}
              </option>
            ))}
          </Select>

          {error && (
            <p role="alert" className="text-red-600">
              Could not place the order. {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-buy px-6 py-3 font-medium transition duration-300 hover:brightness-95 active:scale-[0.98] disabled:cursor-default disabled:opacity-50"
          >
            {saving ? 'Placing order...' : 'Place order'}
          </button>
        </fieldset>
      </form>
    </Modal>
  )
}

function StepButton({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="size-8 cursor-pointer rounded-full bg-white font-medium transition duration-300 hover:bg-black/10 active:scale-95 disabled:cursor-default disabled:opacity-40"
      {...props}
    >
      {children}
    </button>
  )
}

export default CartModal
