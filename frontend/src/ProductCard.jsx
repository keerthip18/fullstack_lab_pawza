import { useState } from 'react'
import { MAX_QUANTITY } from './cart.js'
import { formatPrice } from './formatPrice.js'
import ProductImage from './ProductImage.jsx'

const QUANTITIES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

function ProductCard({ product, inCart, onAdd }) {
  const [quantity, setQuantity] = useState(1)

  // "$1,200.00" becomes "$1,200" and "00", so the cents can be small.
  const [dollars, cents] = formatPrice(product.price).split('.')

  function handleAdd() {
    onAdd(product.id, quantity)
    setQuantity(1)
  }

  return (
    <li className="group flex animate-rise flex-col rounded-card bg-white p-3 shadow-card sm:p-4">
      <div className="rounded-2xl bg-page p-4">
        <ProductImage
          name={product.product_name}
          className="mx-auto aspect-square w-full max-w-44 transition-transform duration-500 ease-smooth group-hover:scale-105"
        />
      </div>

      <h2 className="mt-4 leading-snug font-medium">{product.product_name}</h2>
      <p className="mt-1 text-sm text-muted">{product.description}</p>

      {/* mt-auto pushes this to the bottom, so the buttons in a row line up. */}
      <div className="mt-auto pt-3">
        <p>
          <span className="sr-only">{formatPrice(product.price)}</span>
          <span aria-hidden="true" className="flex items-start text-2xl font-semibold">
            {dollars}
            <span className="mt-0.5 ml-0.5 text-sm">{cents}</span>
          </span>
        </p>
        <p className="mt-1 h-5 text-sm text-green-700">{inCart > 0 && `${inCart} in cart`}</p>

        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <select
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            aria-label={`Quantity of ${product.product_name}`}
            className="h-10 cursor-pointer rounded-full border border-black/20 bg-page px-3 text-sm"
          >
            {QUANTITIES.map((number) => (
              <option key={number} value={number}>
                Qty: {number}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAdd}
            disabled={inCart >= MAX_QUANTITY}
            aria-label={`Add ${product.product_name} to cart`}
            className="h-10 cursor-pointer sm:flex-1 rounded-full bg-buy px-3 text-sm font-medium whitespace-nowrap transition duration-300 hover:brightness-95 active:scale-95 disabled:cursor-default disabled:opacity-50"
          >
            Add to cart
          </button>
        </div>
      </div>
    </li>
  )
}

export default ProductCard
