import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getBookById, updateBook } from '../services/bookService.js'
import { getAuthors } from '../services/authorService.js'
import { useToast } from '../context/ToastContext.jsx'
import BookForm from '../components/BookForm.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import NotFound from './NotFound.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

function toFormValues(book) {
  return {
    title: book.title,
    authorId: String(book.author_id),
    rating: String(book.rating),
    ratingCount: String(book.rating_count),
    reviewCount: String(book.review_count),
    description: book.description,
    pages: String(book.pages),
    dateOfPublication: book.date_of_publication || '',
    editionLanguage: book.edition_language,
    price: String(book.price),
    onlineStores: book.online_stores,
  }
}

export default function EditBook() {
  useDocumentTitle('Edit book')
  const { bookId } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [authors, setAuthors] = useState([])
  const [initialValues, setInitialValues] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setStatus('loading')
      try {
        const [book, authorsData] = await Promise.all([getBookById(bookId), getAuthors()])
        if (cancelled) return
        if (!book) {
          setStatus('not-found')
          return
        }
        setAuthors(authorsData)
        setInitialValues(toFormValues(book))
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

  async function handleSubmit(form) {
    try {
      await updateBook(bookId, form)
      showToast('Book updated successfully.')
      navigate(`/books/${bookId}`)
    } catch {
      showToast('Could not save your changes. Please try again.', 'error')
    }
  }

  if (status === 'loading') return <Loader label="Loading book…" />
  if (status === 'not-found') return <NotFound message="We couldn't find that book to edit." />
  if (status === 'error') return <ErrorState message="We couldn't load this book." onRetry={() => window.location.reload()} />

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-display text-3xl text-ink mb-1">Edit book</h1>
      <p className="text-sage text-sm mb-6">This simulates a PUT to /books/{bookId}/ on the future backend.</p>
      <div className="bg-surface rounded-2xl shadow-sm p-6 sm:p-8">
        <BookForm authors={authors} initialValues={initialValues} onSubmit={handleSubmit} submitLabel="Save changes" />
      </div>
    </div>
  )
}
