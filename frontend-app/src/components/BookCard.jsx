import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import StarRating from './StarRating.jsx'
import { formatPrice, formatCompactNumber } from '../utils/format.js'

export default function BookCard({ book, authorName }) {
  const cardRef = useRef(null)

  // A tiny GSAP "lift" on hover — the card rises a few pixels and its
  // shadow deepens, then eases back down on mouse-leave. Simple, but
  // it's the kind of small motion that makes a page feel considered.
  function handleMouseEnter() {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: '0 16px 28px -10px rgba(30, 42, 34, 0.28)',
      duration: 0.25,
      ease: 'power2.out',
    })
  }
  function handleMouseLeave() {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
      duration: 0.25,
      ease: 'power2.out',
    })
  }

  return (
    <Link
      ref={cardRef}
      to={`/books/${book.book_id}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex bg-surface spine rounded-r-lg rounded-l-sm shadow-sm overflow-hidden"
    >
      <img
        src={book.cover_image}
        alt={`Cover of ${book.title}`}
        className="w-24 sm:w-28 h-full object-cover shrink-0"
        loading="lazy"
      />
      <div className="flex flex-col justify-between p-4 min-w-0 flex-1">
        <div>
          <h3 className="font-display text-lg leading-snug text-ink group-hover:text-brass-dark transition-colors line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-sage mt-0.5">{authorName || 'Unknown author'}</p>
          <p className="text-sm text-ink-soft mt-2 line-clamp-2">{book.description}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mt-3 text-xs text-sage">
          <StarRating rating={book.rating} />
          <span>{formatCompactNumber(book.review_count)} reviews</span>
          <span>{book.pages} pages</span>
          <span>{book.edition_language}</span>
          <span className="font-semibold text-ink">{formatPrice(book.price)}</span>
        </div>
      </div>
    </Link>
  )
}
