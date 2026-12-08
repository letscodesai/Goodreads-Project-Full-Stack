import { Link } from 'react-router-dom'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function NotFound({ message = "The page you're looking for doesn't exist." }) {
  useDocumentTitle('Not found')
  return (
    <div className="flex flex-col items-center justify-center text-center py-24">
      <p className="font-display text-6xl text-brass mb-4">404</p>
      <h1 className="font-display text-2xl text-ink mb-2">Page not found</h1>
      <p className="text-sage max-w-sm mb-6">{message}</p>
      <Link to="/" className="px-5 py-2.5 rounded-md bg-ink text-parchment font-semibold hover:bg-ink-light transition-colors">
        Back to home
      </Link>
    </div>
  )
}
