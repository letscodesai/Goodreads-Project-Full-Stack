import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function Field({ label, value }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-sage uppercase tracking-wide">{label}</dt>
      <dd className="text-ink mt-0.5">{value || '—'}</dd>
    </div>
  )
}

export default function Profile() {
  useDocumentTitle('Profile')
  const { user, token } = useAuth()
  const [showToken, setShowToken] = useState(false)

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-display text-3xl text-ink mb-1">Your profile</h1>
      <p className="text-sage text-sm mb-6">
        This simulates <code className="text-xs bg-parchment-dark px-1 py-0.5 rounded">GET /profile/</code>, which the future
        backend will resolve from your JWT via authentication middleware.
      </p>

      <div className="bg-surface rounded-2xl shadow-sm p-6 sm:p-8">
        <dl className="grid grid-cols-2 gap-6">
          <Field label="Username" value={user?.username} />
          <Field label="Name" value={user?.name} />
          <Field label="Gender" value={user?.gender} />
          <Field label="Location" value={user?.location} />
          <Field label="Account status" value="Active (demo)" />
        </dl>
      </div>

      <div className="bg-ink rounded-2xl p-6 sm:p-8 mt-6 text-parchment">
        <h2 className="font-display text-lg mb-2">Developer note: session token</h2>
        <p className="text-parchment/70 text-sm mb-4">
          When the real backend exists, every request from this app will carry your session as an HTTP header:
        </p>
        <code className="block bg-black/30 rounded-md p-3 text-sm text-brass-light break-all">
          Authorization: Bearer {showToken ? token : '••••••••••••••••••••••••'}
        </code>
        <button
          onClick={() => setShowToken((v) => !v)}
          className="mt-3 text-sm font-medium text-brass-light hover:underline"
        >
          {showToken ? 'Hide token' : 'Reveal demo token'}
        </button>
        <p className="text-parchment/50 text-xs mt-4">
          This is a locally-generated demo token, not a real JWT. The real backend will issue a signed JWT after
          verifying your password with bcrypt, and its signing secret will exist only on the server.
        </p>
      </div>
    </div>
  )
}
