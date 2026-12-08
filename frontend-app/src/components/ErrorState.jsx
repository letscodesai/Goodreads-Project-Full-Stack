export default function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 border border-burgundy/30 bg-burgundy/5 rounded-xl">
      <p className="text-burgundy-dark font-medium mb-3">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm font-medium px-4 py-2 rounded-md border border-burgundy/40 text-burgundy-dark hover:bg-burgundy/10 transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  )
}
