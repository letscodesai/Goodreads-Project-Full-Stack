import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBooks } from '../services/bookService.js'
import { getAuthors } from '../services/authorService.js'
import { useAuth } from '../context/AuthContext.jsx'
import BookCard from '../components/BookCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useFadeIn from '../hooks/useFadeIn.js'
import useCountUp from '../hooks/useCountUp.js'
import useStaggerReveal from '../hooks/useStaggerReveal.js'

// A dashboard stat that counts up from 0 to its final value the first
// time it appears — a small, classic "award site" touch.
function Stat({ value, decimals = 0, label }) {
  const displayValue = useCountUp(value, { decimals })
  return (
    <div className="text-center">
      <p className="font-display text-3xl sm:text-4xl text-ink">{displayValue}</p>
      <p className="text-sage text-sm mt-1">{label}</p>
    </div>
  )
}

// Every Section reveals its cards with a staggered fade-up the moment
// its data is ready. `revealKey` should change whenever `items` change
// so the animation replays for fresh content.
function Section({ title, items, revealKey, renderItem }) {
  const gridRef = useStaggerReveal('.reveal-item', [revealKey])
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl text-ink mb-4">{title}</h2>
      <div ref={gridRef} className="grid sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div className="reveal-item" key={item.book_id}>
            {renderItem(item)}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  useDocumentTitle('Home')
  const { isAuthenticated, user } = useAuth()
  const [books, setBooks] = useState([])
  const [authors, setAuthors] = useState([])
  const [status, setStatus] = useState('loading')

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

  const averageRating = useMemo(() => {
    if (books.length === 0) return 0
    return books.reduce((sum, b) => sum + b.rating, 0) / books.length
  }, [books])

  const recentlyAdded = useMemo(
    () => [...books].sort((a, b) => b.book_id - a.book_id).slice(0, 4),
    [books],
  )
  const highlyRated = useMemo(
    () => [...books].sort((a, b) => b.rating - a.rating).slice(0, 4),
    [books],
  )
  const popular = useMemo(
    () => [...books].sort((a, b) => b.review_count - a.review_count).slice(0, 4),
    [books],
  )

  // Fades and rises into place the first time the hero renders.
  const heroRef = useFadeIn({ y: 20, duration: 0.7 })

  if (status === 'loading') return <Loader label="Loading your library…" />
  if (status === 'error') return <ErrorState message="We couldn't load the library right now." onRetry={() => window.location.reload()} />

  return (
    <div>
      <section ref={heroRef} className="bg-ink rounded-2xl px-6 sm:px-10 py-12 sm:py-16 text-parchment">
        <p className="text-brass-light font-medium mb-2">
          {isAuthenticated ? `Welcome back, ${user?.name?.split(' ')[0] || 'reader'}` : 'A home for what you read next'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl leading-tight max-w-2xl">
          Track, discover, and organize every book worth remembering.
        </h1>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link to="/books" className="px-5 py-3 rounded-md bg-brass text-ink font-semibold hover:bg-brass-light transition-colors">
            Browse books
          </Link>
          <Link to="/authors" className="px-5 py-3 rounded-md border border-parchment/30 text-parchment font-semibold hover:bg-white/5 transition-colors">
            Browse authors
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-4 mt-10 bg-surface rounded-xl py-8 shadow-sm">
        <Stat value={books.length} label="Books" />
        <Stat value={authors.length} label="Authors" />
        <Stat value={averageRating} decimals={1} label="Average rating" />
      </div>

      <Section
        title="Recently added"
        items={recentlyAdded}
        revealKey={recentlyAdded.map((b) => b.book_id).join(',')}
        renderItem={(book) => <BookCard book={book} authorName={authorMap.get(book.author_id)} />}
      />

      <Section
        title="Highly rated"
        items={highlyRated}
        revealKey={highlyRated.map((b) => b.book_id).join(',')}
        renderItem={(book) => <BookCard book={book} authorName={authorMap.get(book.author_id)} />}
      />

      <Section
        title="Popular with readers"
        items={popular}
        revealKey={popular.map((b) => b.book_id).join(',')}
        renderItem={(book) => <BookCard book={book} authorName={authorMap.get(book.author_id)} />}
      />
    </div>
  )
}
