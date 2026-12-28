import { useEffect, useState } from 'react'
import { loadJson } from './api.js'
import Field from './Field.jsx'
import { formatAddress } from './formatAddress.js'
import { formatPrice } from './formatPrice.js'
import Modal from './Modal.jsx'
import OrderStatus from './OrderStatus.jsx'

function OrderDetails({ orderId, customers, onClose }) {
  const [order, setOrder] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadOrder() {
      try {
        setOrder(await loadJson(`/orders/${orderId}/`))
      } catch (err) {
        setError(err.message)
      }
    }

    loadOrder()
  }, [orderId])

  return (
    <Modal title="Order details" onClose={onClose}>
      {error && <p className="text-red-600">Could not load order. {error}</p>}
      {!order && !error && <p className="text-muted">Loading...</p>}
      {order && <OrderInfo order={order} customers={customers} />}
    </Modal>
  )
}

function OrderInfo({ order, customers }) {
  // The order only has ids, so look up the customer and address they point to.
  const customer = customers.find((customer) => customer.id === order.customer)
  const address = customer?.addresses.find((address) => address.id === order.shipping_address)

  return (
    <div className="animate-rise">
      <dl className="space-y-2">
        <Field label="Order number" value={order.order_number} />
        <Field label="Customer" value={customer && `${customer.first_name} ${customer.last_name}`} />
        <Field label="Status" value={<OrderStatus status={order.order_status} />} />
        <Field label="Date" value={new Date(order.order_date).toLocaleString()} />
        <Field label="Ship to" value={address && formatAddress(address)} />
      </dl>

      <h3 className="mt-8 mb-3 text-xl font-semibold">Items</h3>
      <ul className="space-y-3">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 rounded-2xl bg-page p-4">
            <div>
              <p>{item.product_name}</p>
              <p className="text-sm text-muted">
                {item.quantity} × {formatPrice(item.unit_price)}
              </p>
            </div>
            <p className="tabular-nums">{formatPrice(item.sub_total)}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between px-4 text-xl font-semibold">
        <span>Total</span>
        <span className="tabular-nums">{formatPrice(order.total_amount)}</span>
      </p>
    </div>
  )
}

export default OrderDetails
