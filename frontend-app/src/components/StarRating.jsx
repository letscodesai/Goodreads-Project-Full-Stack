function Star({ fill }) {
  // fill: 0 (empty), 0.5 (half), 1 (full)
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={`grad-${fill}-${Math.random()}`}>
          <stop offset={`${fill * 100}%`} stopColor="#B98B3E" />
          <stop offset={`${fill * 100}%`} stopColor="#EDE5D3" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6-5.9-3.3-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
        fill={fill === 1 ? '#B98B3E' : fill === 0 ? '#EDE5D3' : 'url(#grad)'}
        stroke="#B98B3E"
        strokeWidth="0.5"
      />
    </svg>
  )
}

export default function StarRating({ rating = 0, showValue = true, size = 'sm' }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    const fill = Math.max(0, Math.min(1, rating - (i - 1)))
    stars.push(<Star key={i} fill={fill} />)
  }
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">{stars}</div>
      {showValue && (
        <span className={`font-medium text-ink ${size === 'lg' ? 'text-base' : 'text-sm'}`}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}
