import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getAuthorById } from '../services/authorService.js'
import { getBooksByAuthor } from '../services/bookService.js'
import BookCard from '../components/BookCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'
import NotFound from './NotFound.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useStaggerReveal from '../hooks/useStaggerReveal.js'

export default function AuthorDetails() {
  const { authorId } = useParams()
  const [author, setAuthor] = useState(null)
  useDocumentTitle(author?.name)
  const [books, setBooks] = useState([])
  const [status, setStatus] = useState('loading')

  // Re-plays a staggered fade-up whenever this author's book list loads.
  const gridRef = useStaggerReveal('.reveal-item', [books.map((b) => b.book_id).join(',')])

  useEffect(() => {
    let cancelled = false
    async function load() {
      setStatus('loading')
      try {
        const authorData = await getAuthorById(authorId)
        if (cancelled) return
        if (!authorData) {
          setStatus('not-found')
          return
        }
        setAuthor(authorData)
        const booksData = await getBooksByAuthor(authorId)
        if (!cancelled) setBooks(booksData)
        setStatus('success')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [authorId])

  if (status === 'loading') return <Loader label="Loading author…" />
  if (status === 'not-found') return <NotFound message="We couldn't find that author." />
  if (status === 'error') return <ErrorState message="We couldn't load this author." onRetry={() => window.location.reload()} />

  return (
    <div>
      <Link to="/authors" className="text-sm text-sage hover:text-ink font-medium">
        ← Back to authors
      </Link>

      <div className="mt-4 mb-8">
        <h1 className="font-display text-3xl text-ink">{author.name}</h1>
        <p className="text-sage text-sm mt-1">
          {books.length} {books.length === 1 ? 'book' : 'books'} in the library
        </p>
      </div>

      {books.length === 0 ? (
        <EmptyState title="No books by this author yet" />
      ) : (
        <div ref={gridRef} className="grid sm:grid-cols-2 gap-4">
          {books.map((book) => (
            <div className="reveal-item" key={book.book_id}>
              <BookCard book={book} authorName={author.name} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
