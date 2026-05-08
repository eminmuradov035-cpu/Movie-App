export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="empty-state error-state" role="alert">
      <h2>Unable to load movies</h2>
      <p>{message}</p>
      <button className="open-button" type="button" onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}
