import { useMemo, useState } from 'react'
import type { MovieComment } from '../types/movie'

const COMMENTS_KEY = 'movieComments'

function readStoredComments() {
  try {
    const stored = localStorage.getItem(COMMENTS_KEY)
    return stored ? (JSON.parse(stored) as MovieComment[]) : []
  } catch {
    return []
  }
}

function saveStoredComments(comments: MovieComment[]) {
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments))
}

export function useMovieComments(movieId?: string) {
  const [comments, setComments] = useState<MovieComment[]>(readStoredComments)

  const movieComments = useMemo(
    () => comments.filter((comment) => comment.movieId === movieId),
    [comments, movieId],
  )

  const addComment = (name: string, text: string) => {
    if (!movieId) {
      return
    }

    const nextComment: MovieComment = {
      id: crypto.randomUUID(),
      movieId,
      name: name.trim() || 'Movie Fan',
      text: text.trim(),
      createdAt: new Date().toISOString(),
    }

    setComments((current) => {
      const next = [nextComment, ...current]
      saveStoredComments(next)
      return next
    })
  }

  return { comments: movieComments, addComment }
}
