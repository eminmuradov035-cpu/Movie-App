import { Film } from 'lucide-react'
import { useState } from 'react'

type PosterImageProps = {
  title: string
  poster: string
}

export function PosterImage({ title, poster }: PosterImageProps) {
  const [failed, setFailed] = useState(!poster || poster === 'N/A')

  return (
    <div className="poster-frame">
      {failed ? (
        <div className="poster-fallback" role="img" aria-label={`${title} poster unavailable`}>
          <Film size={52} aria-hidden="true" />
          <span>Poster unavailable</span>
        </div>
      ) : (
        <img src={poster} alt={`${title} poster`} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  )
}
