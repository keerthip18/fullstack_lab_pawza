const COLORS = {
  pending: 'text-amber-700',
  paid: 'text-link',
  shipped: 'text-link',
  delivered: 'text-green-700',
  cancelled: 'text-muted',
}

function OrderStatus({ status }) {
  return <span className={`capitalize ${COLORS[status]}`}>{status}</span>
}

export default OrderStatus
