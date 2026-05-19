import { useEffect, useRef } from 'react'

type UseInfiniteScrollOptions = {
  enabled: boolean
  hasMore: boolean
  isLoading: boolean
  onLoadMore: () => void
  rootMargin?: string
}

export function useInfiniteScroll({
  enabled,
  hasMore,
  isLoading,
  onLoadMore,
  rootMargin = '240px',
}: UseInfiniteScrollOptions) {
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!enabled || !hasMore) {
      return
    }

    const node = sentinelRef.current

    if (!node) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries

        if (entry?.isIntersecting && !isLoading) {
          onLoadMore()
        }
      },
      { rootMargin },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [enabled, hasMore, isLoading, onLoadMore, rootMargin])

  return sentinelRef
}
