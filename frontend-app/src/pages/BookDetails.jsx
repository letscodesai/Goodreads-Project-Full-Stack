import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getBookById, deleteBook } from '../services/bookService.js'
import { getAuthorById } from '../services/authorService.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import StarRating from '../components/StarRating.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import NotFound from './NotFound.jsx'
import { formatDate, formatPrice, formatCompactNumber } from '../utils/format.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useFadeIn from '../hooks/useFadeIn.js'

export default function BookDetails() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const { showToast } = useToast()

  const [book, setBook] = useState(null)
  const [author, setAuthor] = useState(null)
  const [status, setStatus] = useState('loading')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  useDocumentTitle(book?.title)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setStatus('loading')
      try {
        const bookData = await getBookById(bookId)
        if (cancelled) return
        if (!bookData) {
          setStatus('not-found')
          return
        }
        setBook(bookData)
        const authorData = await getAuthorById(bookData.author_id)
        if (!cancelled) setAuthor(authorData)
        setStatus('success')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [bookId])

  async function handleDelete() {
    setIsDeleting(true)
    try {
      await deleteBook(bookId)
      showToast('Book deleted successfully.')
      navigate('/books')
    } catch {
      showToast('Could not delete this book. Please try again.', 'error')
      setIsDeleting(false)
      setConfirmOpen(false)
    }
  }

  // Declared unconditionally (see hooks rule below) but only visually
  // relevant once the book has loaded.
  const detailsRef = useFadeIn({ y: 14, duration: 0.5, deps: [book?.book_id] })

  if (status === 'loading') return <Loader label="Loading book…" />
  if (status === 'not-found') return <NotFound message="We couldn't find that book." />
  if (status === 'error') return <ErrorState message="We couldn't load this book." onRetry={() => window.location.reload()} />

  return (
    <div>
      <Link to="/books" className="text-sm text-sage hover:text-ink font-medium">
        ← Back to books
      </Link>

      <div ref={detailsRef} className="mt-4 bg-surface rounded-2xl shadow-sm p-6 sm:p-8 grid sm:grid-cols-[220px_1fr] gap-8">
        <img
          src={book.cover_image}
          alt={`Cover of ${book.title}`}
          className="w-40 sm:w-full rounded-lg shadow-md mx-auto sm:mx-0"
        />

        <div>
          <h1 className="font-display text-3xl text-ink">{book.title}</h1>
          {author && (
            <Link to={`/authors/${author.author_id}`} className="text-brass-dark hover:underline font-medium">
              {author.name}
            </Link>
          )}

          <div className="flex items-center gap-3 mt-3">
            <StarRating rating={book.rating} size="lg" />
            <span className="text-sage text-sm">
              {formatCompactNumber(book.rating_count)} ratings · {formatCompactNumber(book.review_count)} reviews
            </span>
          </div>

          <p className="text-ink-soft mt-4 leading-relaxed">{book.description}</p>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 text-sm">
            <div>
              <dt className="text-sage">Pages</dt>
              <dd className="text-ink font-medium">{book.pages}</dd>
            </div>
            <div>
              <dt className="text-sage">Published</dt>
              <dd className="text-ink font-medium">{formatDate(book.date_of_publication)}</dd>
            </div>
            <div>
              <dt className="text-sage">Language</dt>
              <dd className="text-ink font-medium">{book.edition_language}</dd>
            </div>
            <div>
              <dt className="text-sage">Price</dt>
              <dd className="text-ink font-medium">{formatPrice(book.price)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sage">Available at</dt>
              <dd className="text-ink font-medium">{book.online_stores}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 mt-8">
            {author && (
              <Link
                to={`/authors/${author.author_id}`}
                className="px-4 py-2 rounded-md border border-ink/20 text-ink font-medium hover:bg-parchment-dark transition-colors"
              >
                View author
              </Link>
            )}
            {isAuthenticated && (
              <>
                <Link
                  to={`/books/${book.book_id}/edit`}
                  className="px-4 py-2 rounded-md bg-ink text-parchment font-medium hover:bg-ink-light transition-colors"
                >
                  Edit
                </Link>
                <button
                  onClick={() => setConfirmOpen(true)}
                  className="px-4 py-2 rounded-md border border-burgundy/40 text-burgundy-dark font-medium hover:bg-burgundy/10 transition-colors"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this book?"
        message={`"${book.title}" will be permanently removed from your library.`}
        confirmLabel="Delete"
        isSubmitting={isDeleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  )
}
