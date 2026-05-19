type TrailerPlayerProps = {
  embedUrl: string
  title: string
}

export function TrailerPlayer({ embedUrl, title }: TrailerPlayerProps) {
  return (
    <div className="trailer-frame">
      <iframe
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        loading="lazy"
      />
    </div>
  )
}
