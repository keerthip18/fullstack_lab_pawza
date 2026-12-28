import { useEffect, useState } from 'react'
import { apiFetch } from './api.js'
import Field from './Field.jsx'
import { formatPrice } from './formatPrice.js'
import Modal from './Modal.jsx'
import ProductImage from './ProductImage.jsx'

function ProductDetails({ productId, onClose }) {
  const [product, setProduct] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await apiFetch(`/products/${productId}/`)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        setProduct(await response.json())
      } catch (err) {
        setError(err.message)
      }
    }

    loadProduct()
  }, [productId])

  return (
    <Modal title="Product details" onClose={onClose}>
      {error && <p className="text-red-600">Could not load product. {error}</p>}
      {!product && !error && <p className="text-muted">Loading...</p>}
      {product && <ProductInfo product={product} />}
    </Modal>
  )
}

function ProductInfo({ product }) {
  return (
    <div className="animate-rise">
      <div className="mb-6 rounded-2xl bg-page p-4">
        <ProductImage product={product} className="mx-auto size-48" />
      </div>
      <dl className="space-y-2">
        <Field label="Name" value={product.product_name} />
        <Field label="Price" value={formatPrice(product.price)} />
        <Field label="SKU" value={product.sku} />
        <Field label="Active" value={product.is_active ? 'Yes' : 'No'} />
        <Field label="Description" value={product.description} />
      </dl>

      <h3 className="mt-8 mb-3 text-xl font-semibold">Categories</h3>
      {product.categories.length === 0 && <p className="text-muted">No categories.</p>}
      <ul className="flex flex-wrap gap-2">
        {product.categories.map((category) => (
          <li key={category.id} className="rounded-full bg-page px-4 py-2 text-sm font-medium">
            {category.category_name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProductDetails
