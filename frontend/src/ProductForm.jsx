import { useState } from 'react'
import { apiFetch } from './api.js'
import Input from './Input.jsx'
import { inputStyle } from './inputStyle.js'
import Modal from './Modal.jsx'
import ProductImage from './ProductImage.jsx'

// Like CustomerForm: with a product it edits, without one it adds.
function ProductForm({ product, categories, onSaved, onClose }) {
  const isEditing = Boolean(product)
  const title = isEditing ? 'Edit product' : 'Add product'
  const oldCategoryIds = (product?.categories ?? []).map((category) => category.id)

  // Kept in state so the preview changes while you type.
  const [imageUrl, setImageUrl] = useState(product?.image_url ?? '')

  const [saving, setSaving] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)

    const data = {
      product_name: values.get('product_name'),
      sku: values.get('sku'),
      price: values.get('price'),
      image_url: imageUrl.trim(),
      description: values.get('description'),
      is_active: values.get('is_active') === 'on',
      // getAll gives every ticked box. This fills the product_category table.
      category_ids: values.getAll('category_ids').map(Number),
    }

    setSaving(true)
    setFieldErrors({})
    setError(null)

    try {
      const path = isEditing ? `/products/${product.id}/` : '/products/'
      const response = await apiFetch(path, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        // Don't send cookies, for the same reason as in CustomerForm.
        credentials: 'omit',
      })

      if (response.status === 400) {
        const errors = await response.json()
        setFieldErrors(errors)
        // These two have no <Input> to show their message, so show it below.
        const others = [errors.description, errors.category_ids].flat().filter(Boolean)
        if (others.length > 0) setError(others.join(' '))
        return
      }
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      onSaved(await response.json())
      form.closest('dialog').close()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input label="Product name" name="product_name" defaultValue={product?.product_name} maxLength={255} required errors={fieldErrors} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="SKU" name="sku" defaultValue={product?.sku} maxLength={100} required errors={fieldErrors} />
          <Input label="Price (USD)" name="price" type="number" min="0" max="99999999.99" step="0.01" defaultValue={product?.price} required errors={fieldErrors} />
        </div>
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <Input label="Photo link (optional)" name="image_url" type="url" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} placeholder="https://..." maxLength={500} errors={fieldErrors} />
          </div>
          {/* Shows the drawing when there is no link, or when it doesn't work. */}
          <div className="rounded-xl bg-page p-1.5">
            <ProductImage product={{ product_name: product?.product_name ?? '', image_url: imageUrl.trim() }} className="size-16" />
          </div>
        </div>
        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm text-muted">
            Description (optional)
          </label>
          <textarea
            id="description"
            name="description"
            defaultValue={product?.description}
            className={`${inputStyle} min-h-24 py-3`}
          />
        </div>

        <fieldset>
          <legend className="mb-3 text-xl font-semibold">Categories</legend>
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-page p-4 sm:p-5">
            {categories.map((category) => (
              <label key={category.id} className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  name="category_ids"
                  value={category.id}
                  defaultChecked={oldCategoryIds.includes(category.id)}
                  className="size-5 shrink-0 accent-link"
                />
                {category.category_name}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex w-fit cursor-pointer items-center gap-3">
          <input type="checkbox" name="is_active" defaultChecked={product?.is_active ?? true} className="size-5 accent-link" />
          Active product
        </label>

        {error && (
          <p role="alert" className="text-red-600">
            Could not save the product. {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full cursor-pointer rounded-full bg-link px-6 py-3 font-medium text-white transition duration-300 hover:brightness-110 active:scale-[0.98] disabled:cursor-default disabled:opacity-50"
        >
          {saving ? 'Saving...' : isEditing ? 'Save changes' : 'Add product'}
        </button>
      </form>
    </Modal>
  )
}

export default ProductForm
