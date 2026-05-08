export function DetailSkeleton() {
  return (
    <div className="movie-detail detail-loading">
      <div className="detail-poster skeleton" />
      <div className="detail-copy">
        <div className="skeleton-line small" />
        <div className="skeleton-line title" />
        <div className="skeleton-line wide" />
        <div className="skeleton-line wide" />
        <div className="skeleton-line" />
      </div>
    </div>
  )
}
