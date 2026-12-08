import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBook } from '../services/bookService.js'
import { getAuthors } from '../services/authorService.js'
import { useToast } from '../context/ToastContext.jsx'
import BookForm from '../components/BookForm.jsx'
import Loader from '../components/Loader.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function AddBook() {
  useDocumentTitle('Add a book')
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [authors, setAuthors] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    getAuthors()
      .then((data) => {
        setAuthors(data)
        setStatus('success')
      })
      .catch(() => setStatus('error'))
  }, [])

  async function handleSubmit(form) {
    try {
      const newBook = await createBook(form)
      showToast('Book added to your library.')
      navigate(`/books/${newBook.book_id}`)
    } catch {
      showToast('Could not add this book. Please try again.', 'error')
    }
  }

  if (status === 'loading') return <Loader label="Preparing form…" />

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-display text-3xl text-ink mb-1">Add a book</h1>
      <p className="text-sage text-sm mb-6">This simulates a POST to /books/ on the future backend.</p>
      <div className="bg-surface rounded-2xl shadow-sm p-6 sm:p-8">
        <BookForm authors={authors} onSubmit={handleSubmit} submitLabel="Add book" />
      </div>
    </div>
  )
}
