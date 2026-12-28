import { useEffect, useState } from 'react'
import { loadJson } from './api.js'
import { addToCart, changeQuantity, loadCart, saveCart } from './cart.js'
import CartModal from './CartModal.jsx'
import FilterButton from './FilterButton.jsx'
import { CartIcon } from './Icons.jsx'
import { inputStyle } from './inputStyle.js'
import ProductCard from './ProductCard.jsx'

// How many products to show at first, and how many "Show more" adds.
const PAGE_SIZE = 24

// Takes one product from each category in turn. Otherwise the shop would open
// with a long row of iPhones that only differ in color.
function mixCategories(products) {
  const groups = new Map()
  for (const product of products) {
    const id = product.categories[0]?.id
    groups.set(id, [...(groups.get(id) ?? []), product])
  }
  const longest = Math.max(0, ...[...groups.values()].map((group) => group.length))
  return Array.from({ length: longest }, (_, index) =>
    [...groups.values()].map((group) => group[index]).filter(Boolean),
  ).flat()
}

function Checkout() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState(null)
  const [limit, setLimit] = useState(PAGE_SIZE)

  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const [productData, categoryData, customerData] = await Promise.all([
          loadJson('/products/'),
          loadJson('/categories/'),
          loadJson('/customers/'),
        ])
        // Only show what can be bought, and who can buy.
        setProducts(mixCategories(productData.filter((product) => product.is_active)))
        setCategories(categoryData)
        setCustomers(customerData.filter((customer) => customer.is_active))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  // Remember the cart every time it changes.
  useEffect(() => saveCart(cart), [cart])

  if (loading) return <p className="text-muted">Loading products...</p>
  if (error) return <p className="text-red-600">Could not load products. {error}</p>

  const words = search.toLowerCase().split(' ').filter(Boolean)
  const matches = products.filter((product) => {
    const text = `${product.product_name} ${product.description}`.toLowerCase()
    const inCategory =
      categoryId === null || product.categories.some((category) => category.id === categoryId)
    return inCategory && words.every((word) => text.includes(word))
  })
  const shown = matches.slice(0, limit)

  // The cart only has ids, so look up each product. One that has been deleted or
  // switched off since you added it is left out.
  const cartItems = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.product) }))
    .filter((item) => item.product)
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  function getInCart(productId) {
    return cart.find((item) => item.product === productId)?.quantity ?? 0
  }

  function filterBy(id) {
    setCategoryId(id)
    setLimit(PAGE_SIZE)
  }

  return (
    <>
      {/* Stays under the header, so the cart is always one click away. */}
      <div className="sticky top-14 z-10 -mx-6 mb-2 flex items-center gap-3 bg-page/80 px-6 py-3 backdrop-blur-xl">
        <input
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setLimit(PAGE_SIZE)
          }}
          placeholder="Search products"
          aria-label="Search products"
          className={inputStyle}
        />
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-buy px-5 font-medium transition duration-300 hover:brightness-95 active:scale-95"
        >
          <CartIcon />
          Cart
          <span role="status" className="tabular-nums">
            {count}
          </span>
        </button>
      </div>

      <div role="group" aria-label="Filter by category" className="-mx-6 mb-5 flex animate-rise gap-2 overflow-x-auto px-6 py-1 sm:flex-wrap">
        <FilterButton active={categoryId === null} onClick={() => filterBy(null)}>
          All
        </FilterButton>
        {categories.map((category) => (
          <FilterButton
            key={category.id}
            active={categoryId === category.id}
            onClick={() => filterBy(category.id)}
          >
            {category.category_name}
          </FilterButton>
        ))}
      </div>

      <p role="status" className="mb-3 text-sm text-muted">
        {matches.length === 0
          ? 'No products found.'
          : `Showing ${shown.length} of ${matches.length} products`}
      </p>

      {/* Two columns on a phone. Wider: as many as fit, each at least 228px, so there
          are fewer when the API panel is open. */}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(228px,1fr))] sm:gap-5">
        {shown.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            inCart={getInCart(product.id)}
            onAdd={(id, quantity) => setCart((current) => addToCart(current, id, quantity))}
          />
        ))}
      </ul>

      {matches.length > shown.length && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE_SIZE)}
          className="mx-auto mt-10 block cursor-pointer rounded-full bg-white px-6 py-3 font-medium shadow-card transition duration-300 hover:bg-black/10 active:scale-95"
        >
          Show more
        </button>
      )}

      {cartOpen && (
        <CartModal
          items={cartItems}
          customers={customers}
          onChangeQuantity={(id, quantity) =>
            setCart((current) => changeQuantity(current, id, quantity))
          }
          onOrdered={() => setCart([])}
          onClose={() => setCartOpen(false)}
        />
      )}
    </>
  )
}

export default Checkout
