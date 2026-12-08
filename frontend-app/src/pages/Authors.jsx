import { useEffect, useState } from 'react'
import { getAuthors } from '../services/authorService.js'
import { getBooks } from '../services/bookService.js'
import AuthorCard from '../components/AuthorCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useStaggerReveal from '../hooks/useStaggerReveal.js'

export default function Authors() {
  useDocumentTitle('Authors')
  const [authors, setAuthors] = useState([])
  const [books, setBooks] = useState([])
  const [status, setStatus] = useState('loading')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setStatus('loading')
      try {
        const [authorsData, booksData] = await Promise.all([getAuthors(), getBooks()])
        if (cancelled) return
        setAuthors(authorsData)
        setBooks(booksData)
        setStatus('success')
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  // Computed before any early return so the hook below always runs in
  // the same order on every render (see the Rules of Hooks).
  const filtered = authors.filter((a) => a.name.toLowerCase().includes(search.trim().toLowerCase()))

  // Re-plays the staggered fade-up whenever the filtered list changes.
  const gridRef = useStaggerReveal('.reveal-item', [filtered.map((a) => a.author_id).join(',')])

  if (status === 'loading') return <Loader label="Loading authors…" />
  if (status === 'error') return <ErrorState message="We couldn't load the authors." onRetry={() => window.location.reload()} />

  return (
    <div>
      <h1 className="font-display text-3xl text-ink mb-1">Authors</h1>
      <p className="text-sage text-sm mb-6">{authors.length} authors in the library</p>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search authors by name"
        className="w-full sm:w-80 rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none mb-6"
      />

      {filtered.length === 0 ? (
        <EmptyState title="No authors match your search" />
      ) : (
        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((author) => (
            <div className="reveal-item" key={author.author_id}>
              <AuthorCard
                author={author}
                books={books.filter((b) => b.author_id === author.author_id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
