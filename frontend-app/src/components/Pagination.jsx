export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const pages = []
  const windowSize = 1
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= windowSize) {
      pages.push(i)
    } else if (pages[pages.length - 1] !== '…') {
      pages.push('…')
    }
  }

  const baseBtn =
    'min-w-[2.25rem] h-9 px-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center'

  return (
    <nav className="flex items-center justify-center gap-1 mt-8" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${baseBtn} disabled:opacity-30 text-ink hover:bg-parchment-dark`}
        aria-label="Previous page"
      >
        ‹
      </button>
      {pages.map((p, idx) =>
        p === '…' ? (
          <span key={`ellipsis-${idx}`} className="px-2 text-sage">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            aria-current={p === currentPage ? 'page' : undefined}
            className={`${baseBtn} ${
              p === currentPage ? 'bg-ink text-surface' : 'text-ink hover:bg-parchment-dark'
            }`}
          >
            {p}
          </button>
        ),
      )}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${baseBtn} disabled:opacity-30 text-ink hover:bg-parchment-dark`}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  )
}
