import { useEffect, useState } from 'react'
import { loadJson } from './api.js'
import ConfirmDelete from './ConfirmDelete.jsx'
import FilterButton from './FilterButton.jsx'
import { formatPrice } from './formatPrice.js'
import IconButton from './IconButton.jsx'
import { DeleteIcon, EditIcon, ViewIcon } from './Icons.jsx'
import { inputStyle } from './inputStyle.js'
import OrderDetails from './OrderDetails.jsx'
import OrderForm from './OrderForm.jsx'
import OrderStatus from './OrderStatus.jsx'
import { ORDER_STATUSES } from './orderStatuses.js'

// Suggests the number after the highest one, so ORD-0017 gives ORD-0018.
function getNextNumber(orders) {
  const numbers = orders.map((order) => Number(order.order_number.match(/^ORD-(\d+)$/)?.[1] ?? 0))
  return `ORD-${String(Math.max(0, ...numbers) + 1).padStart(4, '0')}`
}

function OrderList() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState(null)

  // Which pop-up is open, the same way as in CustomerList.
  const [selectedId, setSelectedId] = useState(null)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        // Orders only have ids, so the customers are needed for their names,
        // and the products for the form.
        const [orderData, customerData, productData] = await Promise.all([
          loadJson('/orders/'),
          loadJson('/customers/'),
          loadJson('/products/'),
        ])
        setOrders(orderData)
        setCustomers(customerData)
        setProducts(productData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) return <p className="text-muted">Loading orders...</p>
  if (error) return <p className="text-red-600">Could not load orders. {error}</p>

  function getCustomerName(order) {
    const customer = customers.find((customer) => customer.id === order.customer)
    return customer ? `${customer.first_name} ${customer.last_name}` : '-'
  }

  const words = search.toLowerCase().split(' ').filter(Boolean)
  const shown = orders
    .filter((order) => {
      const text = `${order.order_number} ${getCustomerName(order)}`.toLowerCase()
      return (status === null || order.order_status === status) && words.every((word) => text.includes(word))
    })
    // Newest first.
    .sort((a, b) => new Date(b.order_date) - new Date(a.order_date))

  function handleAdded(order) {
    setOrders((current) => [...current, order])
    // Clear the filters, so you can see the new order.
    setSearch('')
    setStatus(null)
  }

  function handleEdited(order) {
    setOrders((current) => current.map((old) => (old.id === order.id ? order : old)))
  }

  function handleDeleted(orderId) {
    setOrders((current) => current.filter((order) => order.id !== orderId))
  }

  return (
    <>
      <div className="mb-5 flex animate-rise flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by order number or customer"
          aria-label="Search orders"
          className={`${inputStyle} sm:max-w-sm`}
        />
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="shrink-0 cursor-pointer self-end rounded-full bg-link px-5 py-2.5 font-medium text-white transition duration-300 hover:brightness-110 active:scale-95 sm:self-auto"
        >
          Add order
        </button>
      </div>

      <div role="group" aria-label="Filter by status" className="-mx-6 mb-5 flex animate-rise gap-2 overflow-x-auto px-6 py-1 sm:flex-wrap">
        <FilterButton active={status === null} onClick={() => setStatus(null)}>
          All
        </FilterButton>
        {ORDER_STATUSES.map((name) => (
          <FilterButton key={name} active={status === name} onClick={() => setStatus(name)}>
            <span className="capitalize">{name}</span>
          </FilterButton>
        ))}
      </div>

      <p role="status" className="mb-3 text-sm text-muted">
        Showing {shown.length} of {orders.length} orders
      </p>

      {shown.length > 0 && (
        <div className="animate-rise overflow-x-auto rounded-card bg-white p-3 shadow-card [animation-delay:100ms] sm:p-5">
          <table className="w-full text-left">
            <thead className="text-sm text-muted">
              <tr>
                <th className="px-2 py-3 font-medium sm:px-4">Order</th>
                {/* Hidden on a phone to save room. The details pop-up shows them too. */}
                <th className="hidden px-2 py-3 font-medium sm:table-cell sm:px-4">Date</th>
                <th className="px-2 py-3 font-medium sm:px-4">Customer</th>
                <th className="px-2 py-3 font-medium sm:px-4">Status</th>
                <th className="hidden px-2 py-3 font-medium sm:table-cell sm:px-4">Total</th>
                <th className="px-2 py-3 font-medium sm:px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((order, index) => (
                <tr
                  key={order.id}
                  className="animate-rise border-t border-black/5 transition-colors duration-300 hover:bg-page"
                  style={{ animationDelay: `${Math.min(150 + index * 50, 600)}ms` }}
                >
                  <td className="px-2 py-4 font-semibold sm:px-4">{order.order_number}</td>
                  <td className="hidden px-2 py-4 whitespace-nowrap sm:table-cell sm:px-4">
                    {new Date(order.order_date).toLocaleDateString()}
                  </td>
                  <td className="px-2 py-4 sm:px-4">{getCustomerName(order)}</td>
                  <td className="px-2 py-4 sm:px-4">
                    <OrderStatus status={order.order_status} />
                  </td>
                  <td className="hidden px-2 py-4 tabular-nums sm:table-cell sm:px-4">
                    {formatPrice(order.total_amount)}
                  </td>
                  <td className="px-2 py-4 sm:px-4">
                    <div className="-my-2 -ml-1.5 flex sm:-ml-2 sm:gap-1">
                      <IconButton
                        title="View"
                        label={`View ${order.order_number}`}
                        onClick={() => setSelectedId(order.id)}
                      >
                        <ViewIcon />
                      </IconButton>
                      <IconButton
                        title="Edit"
                        label={`Edit ${order.order_number}`}
                        onClick={() => setEditing(order)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        title="Delete"
                        label={`Delete ${order.order_number}`}
                        onClick={() => setDeleting(order)}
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

      {adding && (
        <OrderForm
          nextNumber={getNextNumber(orders)}
          customers={customers}
          products={products}
          onSaved={handleAdded}
          onClose={() => setAdding(false)}
        />
      )}

      {editing && (
        <OrderForm
          key={editing.id}
          order={editing}
          customers={customers}
          products={products}
          onSaved={handleEdited}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDelete
          key={deleting.id}
          noun="order"
          path={`/orders/${deleting.id}/`}
          onDeleted={() => handleDeleted(deleting.id)}
          onClose={() => setDeleting(null)}
        >
          This deletes <strong className="font-semibold">{deleting.order_number}</strong> for{' '}
          {getCustomerName(deleting)}, along with its items. You can&apos;t undo this.
        </ConfirmDelete>
      )}

      {selectedId !== null && (
        <OrderDetails
          key={selectedId}
          orderId={selectedId}
          customers={customers}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  )
}

export default OrderList
