// The cart is a list like [{ product: 12, quantity: 2 }], where product is an id.
// It is kept in localStorage, so it survives a refresh. Django only hears about
// it when you place the order.

export const MAX_QUANTITY = 99

export function loadCart() {
  return JSON.parse(localStorage.getItem('cart')) ?? []
}

export function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart))
}

// Each function below returns a new cart, so React can tell that it changed.

export function addToCart(cart, product, quantity) {
  const old = cart.find((item) => item.product === product)
  if (!old) return [...cart, { product, quantity }]
  return changeQuantity(cart, product, old.quantity + quantity)
}

// A quantity of 0 removes the product.
export function changeQuantity(cart, product, quantity) {
  if (quantity < 1) return cart.filter((item) => item.product !== product)
  const allowed = Math.min(quantity, MAX_QUANTITY)
  return cart.map((item) => (item.product === product ? { ...item, quantity: allowed } : item))
}
