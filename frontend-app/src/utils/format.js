export function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`
}

export function formatCompactNumber(value) {
  return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(value)
}

export function formatDate(dateString) {
  if (!dateString) return 'Unknown'
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return dateString
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
