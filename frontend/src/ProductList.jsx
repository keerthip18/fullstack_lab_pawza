import { useEffect, useState } from 'react'
import { apiFetch } from './api.js'
import ConfirmDelete from './ConfirmDelete.jsx'
import { formatPrice } from './formatPrice.js'
import IconButton from './IconButton.jsx'
import { DeleteIcon, EditIcon, ViewIcon } from './Icons.jsx'
import { inputStyle } from './inputStyle.js'
import ProductDetails from './ProductDetails.jsx'
import ProductForm from './ProductForm.jsx'

async function loadJson(path) {
  const response = await apiFetch(path)
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
  return response.json()
}

function ProductList() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // What the table is narrowed down to. null means every category.
  const [search, setSearch] = useState('')
  const [categoryId, setCategoryId] = useState(null)

  // Which pop-up is open, the same way as in CustomerList.
  const [selectedId, setSelectedId] = useState(null)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        // Promise.all makes both calls at the same time and waits for both.
        const [productData, categoryData] = await Promise.all([
          loadJson('/products/'),
          loadJson('/categories/'),
        ])
        setProducts(productData)
        setCategories(categoryData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) return <p className="text-muted">Loading products...</p>
  if (error) return <p className="text-red-600">Could not load products. {error}</p>

  // Worked out again on every redraw, so it always matches the search and category.
  const words = search.toLowerCase().split(' ').filter(Boolean)
  const shown = products.filter((product) => {
    const text = `${product.product_name} ${product.sku}`.toLowerCase()
    const inCategory =
      categoryId === null || product.categories.some((category) => category.id === categoryId)
    return inCategory && words.every((word) => text.includes(word))
  })

  // Put the new product at the top and clear the filters, so you can see it.
  function handleAdded(product) {
    setProducts((current) => [product, ...current])
    setSearch('')
    setCategoryId(null)
  }

  function handleEdited(product) {
    setProducts((current) => current.map((old) => (old.id === product.id ? product : old)))
  }

  function handleDeleted(productId) {
    setProducts((current) => current.filter((product) => product.id !== productId))
  }

  return (
    <>
      <div className="mb-5 flex animate-rise flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by name or SKU"
          aria-label="Search products"
          className={`${inputStyle} sm:max-w-sm`}
        />
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="shrink-0 cursor-pointer self-end rounded-full bg-link px-5 py-2.5 font-medium text-white transition duration-300 hover:brightness-110 active:scale-95 sm:self-auto"
        >
          Add product
        </button>
      </div>

      {/* One row that scrolls sideways on a phone, and wraps on a wider screen. */}
      <div role="group" aria-label="Filter by category" className="-mx-6 mb-5 flex animate-rise gap-2 overflow-x-auto px-6 py-1 sm:flex-wrap">
        <CategoryButton active={categoryId === null} onClick={() => setCategoryId(null)}>
          All
        </CategoryButton>
        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            active={categoryId === category.id}
            onClick={() => setCategoryId(category.id)}
          >
            {category.category_name}
          </CategoryButton>
        ))}
      </div>

      <p role="status" className="mb-3 text-sm text-muted">
        Showing {shown.length} of {products.length} products
      </p>

      {shown.length > 0 && (
        <div className="animate-rise overflow-x-auto rounded-card bg-white p-3 shadow-card [animation-delay:100ms] sm:p-5">
          <table className="w-full text-left">
            <thead className="text-sm text-muted">
              <tr>
                <th className="px-2 py-3 font-medium sm:px-4">Name</th>
                <th className="px-2 py-3 font-medium sm:px-4">Price</th>
                {/* Hidden on a phone to save room. The details pop-up shows it too. */}
                <th className="hidden px-2 py-3 font-medium sm:table-cell sm:px-4">Active</th>
                <th className="px-2 py-3 font-medium sm:px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((product, index) => (
                <tr
                  key={product.id}
                  className="animate-rise border-t border-black/5 transition-colors duration-300 hover:bg-page"
                  style={{ animationDelay: `${Math.min(150 + index * 50, 600)}ms` }}
                >
                  <td className="px-2 py-4 font-semibold sm:px-4">{product.product_name}</td>
                  <td className="px-2 py-4 tabular-nums sm:px-4">{formatPrice(product.price)}</td>
                  <td className="hidden px-2 py-4 sm:table-cell sm:px-4">
                    {product.is_active ? (
                      <span className="text-green-700">Yes</span>
                    ) : (
                      <span className="text-muted">No</span>
                    )}
                  </td>
                  <td className="px-2 py-4 sm:px-4">
                    <div className="-my-2 -ml-1.5 flex sm:-ml-2 sm:gap-1">
                      <IconButton
                        title="View"
                        label={`View ${product.product_name}`}
                        onClick={() => setSelectedId(product.id)}
                      >
                        <ViewIcon />
                      </IconButton>
                      <IconButton
                        title="Edit"
                        label={`Edit ${product.product_name}`}
                        onClick={() => setEditing(product)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        title="Delete"
                        label={`Delete ${product.product_name}`}
                        onClick={() => setDeleting(product)}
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
        <ProductForm
          categories={categories}
          onSaved={handleAdded}
          onClose={() => setAdding(false)}
        />
      )}

      {editing && (
        <ProductForm
          key={editing.id}
          product={editing}
          categories={categories}
          onSaved={handleEdited}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDelete
          key={deleting.id}
          noun="product"
          path={`/products/${deleting.id}/`}
          onDeleted={() => handleDeleted(deleting.id)}
          onClose={() => setDeleting(null)}
        >
          This deletes <strong className="font-semibold">{deleting.product_name}</strong> (
          {deleting.sku}). You can&apos;t undo this.
        </ConfirmDelete>
      )}

      {selectedId !== null && (
        <ProductDetails
          key={selectedId}
          productId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  )
}

function CategoryButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition duration-300 active:scale-95 ${
        active ? 'bg-ink text-white' : 'bg-white hover:bg-black/10'
      }`}
    >
      {children}
    </button>
  )
}

export default ProductList
