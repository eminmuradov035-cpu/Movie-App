export function MovieGridSkeleton() {
  return (
    <div className="movie-grid" aria-label="Loading movies">
      {Array.from({ length: 8 }, (_, index) => (
        <div className="movie-card skeleton-card" key={index}>
          <div className="poster-frame skeleton" />
          <div className="movie-footer">
            <div className="skeleton-line wide" />
            <div className="skeleton-line" />
            <div className="action-row">
              <div className="skeleton-button" />
              <div className="skeleton-heart" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
