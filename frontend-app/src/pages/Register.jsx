import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

const emptyForm = {
  username: '',
  name: '',
  password: '',
  confirmPassword: '',
  gender: '',
  location: '',
}

export default function Register() {
  useDocumentTitle('Create an account')
  const { register } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const nextErrors = {}
    if (!form.username.trim()) nextErrors.username = 'Username is required.'
    if (!form.name.trim()) nextErrors.name = 'Name is required.'
    if (!form.password || form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    if (!validate()) return
    setIsSubmitting(true)
    try {
      await register(form)
      showToast('Registration successful. You can now log in.')
      navigate('/login')
    } catch (err) {
      setFormError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (field) =>
    `w-full rounded-md border px-3 py-2 text-sm outline-none focus:border-brass ${
      errors[field] ? 'border-burgundy/60' : 'border-sage/30'
    }`

  return (
    <div className="max-w-md mx-auto py-8">
      <h1 className="font-display text-3xl text-ink mb-1">Create an account</h1>
      <p className="text-sage text-sm mb-6">
        This simulates <code className="text-xs bg-parchment-dark px-1 py-0.5 rounded">POST /users/</code> on the future backend.
      </p>

      <form onSubmit={handleSubmit} noValidate className="bg-surface rounded-2xl shadow-sm p-6 space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-ink mb-1">Username *</label>
          <input id="username" name="username" value={form.username} onChange={handleChange} className={inputClass('username')} />
          {errors.username && <p className="text-xs text-burgundy-dark mt-1">{errors.username}</p>}
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1">Full name *</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} className={inputClass('name')} />
          {errors.name && <p className="text-xs text-burgundy-dark mt-1">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-ink mb-1">Password *</label>
            <input id="password" name="password" type="password" value={form.password} onChange={handleChange} className={inputClass('password')} />
            {errors.password && <p className="text-xs text-burgundy-dark mt-1">{errors.password}</p>}
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-ink mb-1">Confirm *</label>
            <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className={inputClass('confirmPassword')} />
            {errors.confirmPassword && <p className="text-xs text-burgundy-dark mt-1">{errors.confirmPassword}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-ink mb-1">Gender</label>
          <input id="gender" name="gender" value={form.gender} onChange={handleChange} className={inputClass('gender')} />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-ink mb-1">Location</label>
          <input id="location" name="location" value={form.location} onChange={handleChange} className={inputClass('location')} />
        </div>

        {formError && <p className="text-sm text-burgundy-dark">{formError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 rounded-md bg-ink text-parchment font-semibold hover:bg-ink-light transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Creating account…' : 'Register'}
        </button>
      </form>

      <p className="text-sm text-sage text-center mt-4">
        Already have an account?{' '}
        <Link to="/login" className="text-brass-dark font-medium hover:underline">Log in</Link>
      </p>
    </div>
  )
}
