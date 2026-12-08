import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

export default function AuthorCard({ author, books }) {
  const featured = books.slice(0, 3)
  const cardRef = useRef(null)

  // Same small hover-lift as BookCard — see the comment there.
  function handleMouseEnter() {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: '0 16px 28px -10px rgba(122, 59, 52, 0.28)',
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
      to={`/authors/${author.author_id}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col bg-surface spine-burgundy rounded-r-lg rounded-l-sm shadow-sm p-5"
    >
      <h3 className="font-display text-xl text-ink group-hover:text-burgundy-dark transition-colors">
        {author.name}
      </h3>
      <p className="text-sm text-sage mt-1">
        {books.length} {books.length === 1 ? 'book' : 'books'} in the library
      </p>
      {featured.length > 0 && (
        <div className="flex gap-2 mt-4">
          {featured.map((book) => (
            <img
              key={book.book_id}
              src={book.cover_image}
              alt=""
              className="w-12 h-16 object-cover rounded-sm"
            />
          ))}
        </div>
      )}
    </Link>
  )
}
