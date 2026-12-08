import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBooks } from '../services/bookService.js'
import { getAuthors } from '../services/authorService.js'
import { useAuth } from '../context/AuthContext.jsx'
import BookCard from '../components/BookCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Pagination from '../components/Pagination.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useStaggerReveal from '../hooks/useStaggerReveal.js'

const PAGE_SIZE = 8

const SORT_OPTIONS = [
  { value: 'title-asc', label: 'Title A–Z' },
  { value: 'title-desc', label: 'Title Z–A' },
  { value: 'rating-desc', label: 'Rating: high to low' },
  { value: 'rating-asc', label: 'Rating: low to high' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export default function Books() {
  useDocumentTitle('Books')
  const { isAuthenticated } = useAuth()
  const [books, setBooks] = useState([])
  const [authors, setAuthors] = useState([])
  const [status, setStatus] = useState('loading')

  const [searchTerm, setSearchTerm] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [language, setLanguage] = useState('all')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('title-asc')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setStatus('loading')
      try {
        const [booksData, authorsData] = await Promise.all([getBooks(), getAuthors()])
        if (cancelled) return
        setBooks(booksData)
        setAuthors(authorsData)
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

  const authorMap = useMemo(() => new Map(authors.map((a) => [a.author_id, a.name])), [authors])
  const languages = useMemo(
    () => ['all', ...new Set(books.map((b) => b.edition_language))],
    [books],
  )

  const filteredBooks = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    let result = books.filter((book) => {
      const authorName = (authorMap.get(book.author_id) || '').toLowerCase()
      const matchesSearch =
        term === '' || book.title.toLowerCase().includes(term) || authorName.includes(term)
      const matchesRating = book.rating >= minRating
      const matchesLanguage = language === 'all' || book.edition_language === language
      const matchesPrice = maxPrice === '' || book.price <= Number(maxPrice)
      return matchesSearch && matchesRating && matchesLanguage && matchesPrice
    })

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'title-asc':
          return a.title.localeCompare(b.title)
        case 'title-desc':
          return b.title.localeCompare(a.title)
        case 'rating-desc':
          return b.rating - a.rating
        case 'rating-asc':
          return a.rating - b.rating
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        default:
          return 0
      }
    })

    return result
  }, [books, authorMap, searchTerm, minRating, language, maxPrice, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE))
  const pageSafe = Math.min(page, totalPages)
  const pagedBooks = filteredBooks.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE)

  useEffect(() => {
    setPage(1)
  }, [searchTerm, minRating, language, maxPrice, sortBy])

  // Re-plays a staggered fade-up every time the visible page of
  // results changes (new search, filter, sort, or page number).
  const gridRef = useStaggerReveal('.reveal-item', [pagedBooks.map((b) => b.book_id).join(',')])

  if (status === 'loading') return <Loader label="Loading books…" />
  if (status === 'error') return <ErrorState message="We couldn't load the books." onRetry={() => window.location.reload()} />

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-3xl text-ink">All books</h1>
          <p className="text-sage text-sm mt-1">{filteredBooks.length} books in the library</p>
        </div>
        {isAuthenticated && (
          <Link
            to="/books/new"
            className="px-4 py-2 rounded-md bg-ink text-parchment font-semibold hover:bg-ink-light transition-colors self-start sm:self-auto"
          >
            + Add a book
          </Link>
        )}
      </div>

      <div className="bg-surface rounded-xl shadow-sm p-4 sm:p-5 mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <label htmlFor="search" className="block text-xs font-semibold text-sage mb-1">
            Search
          </label>
          <input
            id="search"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title or author"
            className="w-full rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          />
        </div>

        <div>
          <label htmlFor="minRating" className="block text-xs font-semibold text-sage mb-1">
            Minimum rating
          </label>
          <select
            id="minRating"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="w-full rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          >
            <option value={0}>Any rating</option>
            <option value={3}>3+ stars</option>
            <option value={4}>4+ stars</option>
            <option value={4.5}>4.5+ stars</option>
          </select>
        </div>

        <div>
          <label htmlFor="language" className="block text-xs font-semibold text-sage mb-1">
            Language
          </label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === 'all' ? 'Any language' : lang}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="maxPrice" className="block text-xs font-semibold text-sage mb-1">
            Max price ($)
          </label>
          <input
            id="maxPrice"
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Any"
            className="w-full rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          />
        </div>

        <div className="lg:col-span-5 flex items-center gap-3 justify-between border-t border-sage/15 pt-4">
          <label htmlFor="sortBy" className="text-xs font-semibold text-sage">
            Sort by
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-md border border-sage/30 px-3 py-2 text-sm focus:border-brass outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {pagedBooks.length === 0 ? (
        <EmptyState
          title="No books match your search"
          message="Try adjusting your filters or search term."
        />
      ) : (
        <>
          <div ref={gridRef} className="grid sm:grid-cols-2 gap-4">
            {pagedBooks.map((book) => (
              <div className="reveal-item" key={book.book_id}>
                <BookCard book={book} authorName={authorMap.get(book.author_id)} />
              </div>
            ))}
          </div>
          <Pagination currentPage={pageSafe} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  )
}
