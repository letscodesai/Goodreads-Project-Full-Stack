export default function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 border border-dashed border-sage/40 rounded-xl bg-surface/60">
      <div className="w-12 h-12 rounded-full bg-parchment-dark flex items-center justify-center mb-4">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-sage" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V4a2 2 0 00-2-2H6.5A2.5 2.5 0 004 4.5v15z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h3 className="font-display text-lg text-ink mb-1">{title}</h3>
      {message && <p className="text-sage text-sm max-w-sm mb-4">{message}</p>}
      {action}
    </div>
  )
}
