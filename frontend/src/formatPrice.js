const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

// Django sends prices as text, like "1200.00". This gives "$1,200.00".
export function formatPrice(price) {
  return dollars.format(Number(price))
}
