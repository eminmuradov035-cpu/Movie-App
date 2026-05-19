/** Standard YouTube embed — most reliable for TMDB trailer keys. */
export function buildYoutubeEmbedUrl(videoKey: string) {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  })

  return `https://www.youtube.com/embed/${videoKey}?${params.toString()}`
}

export function buildYoutubeSearchUrl(searchQuery: string) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`
}

export function buildVimeoEmbedUrl(videoKey: string) {
  return `https://player.vimeo.com/video/${videoKey}?title=0&byline=0&portrait=0`
}
