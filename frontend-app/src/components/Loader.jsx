export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-3 text-sage" role="status" aria-live="polite">
      <div className="w-8 h-8 rounded-full border-2 border-sage/40 border-t-brass animate-spin" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
