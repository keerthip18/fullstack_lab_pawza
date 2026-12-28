// Suggests the number after the highest one, so ORD-0017 gives ORD-0018.
export function getNextNumber(orders) {
  const numbers = orders.map((order) => Number(order.order_number.match(/^ORD-(\d+)$/)?.[1] ?? 0))
  return `ORD-${String(Math.max(0, ...numbers) + 1).padStart(4, '0')}`
}
