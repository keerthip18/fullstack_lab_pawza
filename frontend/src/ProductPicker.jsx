import { useState } from 'react'
import { formatPrice } from './formatPrice.js'
import { inputStyle } from './inputStyle.js'

const MAX_MATCHES = 6

// A search box that shows matching products. Clicking one adds it to the order.
function ProductPicker({ products, onPick }) {
  const [search, setSearch] = useState('')

  const words = search.toLowerCase().split(' ').filter(Boolean)
  const matches =
    words.length === 0
      ? []
      : products
          .filter((product) => {
            const text = `${product.product_name} ${product.sku}`.toLowerCase()
            return words.every((word) => text.includes(word))
          })
          .slice(0, MAX_MATCHES)

  function pick(product) {
    onPick(product)
    setSearch('')
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter') return
    // Enter would normally submit the whole form. Add the first match instead.
    event.preventDefault()
    if (matches.length > 0) pick(matches[0])
  }

  return (
    <div>
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search for a product to add"
        aria-label="Search for a product to add"
        className={inputStyle}
      />
      {words.length > 0 && matches.length === 0 && (
        <p className="mt-2 text-sm text-muted">No products found.</p>
      )}
      {matches.length > 0 && (
        <ul className="mt-2 overflow-hidden rounded-xl border border-black/10">
          {matches.map((product) => (
            <li key={product.id} className="border-b border-black/5 last:border-b-0">
              <button
                type="button"
                onClick={() => pick(product)}
                className="flex w-full cursor-pointer justify-between gap-4 px-4 py-2.5 text-left transition-colors duration-300 hover:bg-page"
              >
                <span>{product.product_name}</span>
                <span className="text-muted tabular-nums">{formatPrice(product.price)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ProductPicker
