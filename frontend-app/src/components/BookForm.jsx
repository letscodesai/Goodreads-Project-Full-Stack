import { useState } from 'react'

const emptyForm = {
  title: '',
  authorId: '',
  rating: '',
  ratingCount: '',
  reviewCount: '',
  description: '',
  pages: '',
  dateOfPublication: '',
  editionLanguage: 'English',
  price: '',
  onlineStores: '',
}

export default function BookForm({ authors, initialValues, onSubmit, submitLabel = 'Save book' }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValues })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const nextErrors = {}
    if (!form.title.trim()) nextErrors.title = 'Title is required.'
    if (!form.authorId) nextErrors.authorId = 'Please choose an author.'
    const rating = Number(form.rating)
    if (form.rating === '' || Number.isNaN(rating) || rating < 0 || rating > 5) {
      nextErrors.rating = 'Rating must be between 0 and 5.'
    }
    const pages = Number(form.pages)
    if (form.pages === '' || Number.isNaN(pages) || pages <= 0) {
      nextErrors.pages = 'Pages must be greater than 0.'
    }
    const price = Number(form.price)
    if (form.price === '' || Number.isNaN(price) || price < 0) {
      nextErrors.price = 'Price cannot be negative.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    try {
      await onSubmit(form)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (field) =>
    `w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-brass ${
      errors[field] ? 'border-burgundy/60' : 'border-sage/30'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="title" className="block text-sm font-medium text-ink mb-1">Title *</label>
        <input id="title" name="title" value={form.title} onChange={handleChange} className={inputClass('title')} />
        {errors.title && <p className="text-xs text-burgundy-dark mt-1">{errors.title}</p>}
      </div>

      <div>
        <label htmlFor="authorId" className="block text-sm font-medium text-ink mb-1">Author *</label>
        <select id="authorId" name="authorId" value={form.authorId} onChange={handleChange} className={inputClass('authorId')}>
          <option value="">Select an author</option>
          {authors.map((a) => (
            <option key={a.author_id} value={a.author_id}>{a.name}</option>
          ))}
        </select>
        {errors.authorId && <p className="text-xs text-burgundy-dark mt-1">{errors.authorId}</p>}
      </div>

      <div>
        <label htmlFor="editionLanguage" className="block text-sm font-medium text-ink mb-1">Edition language</label>
        <input id="editionLanguage" name="editionLanguage" value={form.editionLanguage} onChange={handleChange} className={inputClass('editionLanguage')} />
      </div>

      <div>
        <label htmlFor="rating" className="block text-sm font-medium text-ink mb-1">Rating (0–5) *</label>
        <input id="rating" name="rating" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={handleChange} className={inputClass('rating')} />
        {errors.rating && <p className="text-xs text-burgundy-dark mt-1">{errors.rating}</p>}
      </div>

      <div>
        <label htmlFor="pages" className="block text-sm font-medium text-ink mb-1">Pages *</label>
        <input id="pages" name="pages" type="number" min="1" value={form.pages} onChange={handleChange} className={inputClass('pages')} />
        {errors.pages && <p className="text-xs text-burgundy-dark mt-1">{errors.pages}</p>}
      </div>

      <div>
        <label htmlFor="ratingCount" className="block text-sm font-medium text-ink mb-1">Rating count</label>
        <input id="ratingCount" name="ratingCount" type="number" min="0" value={form.ratingCount} onChange={handleChange} className={inputClass('ratingCount')} />
      </div>

      <div>
        <label htmlFor="reviewCount" className="block text-sm font-medium text-ink mb-1">Review count</label>
        <input id="reviewCount" name="reviewCount" type="number" min="0" value={form.reviewCount} onChange={handleChange} className={inputClass('reviewCount')} />
      </div>

      <div>
        <label htmlFor="dateOfPublication" className="block text-sm font-medium text-ink mb-1">Date of publication</label>
        <input id="dateOfPublication" name="dateOfPublication" type="date" value={form.dateOfPublication} onChange={handleChange} className={inputClass('dateOfPublication')} />
      </div>

      <div>
        <label htmlFor="price" className="block text-sm font-medium text-ink mb-1">Price ($) *</label>
        <input id="price" name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} className={inputClass('price')} />
        {errors.price && <p className="text-xs text-burgundy-dark mt-1">{errors.price}</p>}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="onlineStores" className="block text-sm font-medium text-ink mb-1">Online stores</label>
        <input id="onlineStores" name="onlineStores" value={form.onlineStores} onChange={handleChange} placeholder="e.g. Amazon, Barnes & Noble" className={inputClass('onlineStores')} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="description" className="block text-sm font-medium text-ink mb-1">Description</label>
        <textarea id="description" name="description" rows={4} value={form.description} onChange={handleChange} className={inputClass('description')} />
      </div>

      <div className="sm:col-span-2 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2.5 rounded-md bg-ink text-parchment font-semibold hover:bg-ink-light transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  )
}
