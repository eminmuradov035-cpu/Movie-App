export type ApiMovieSummary = {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

export type ApiMovieDetails = ApiMovieSummary & {
  Rated: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  imdbRating: string
  Response: string
  Error?: string
}

export type SearchResponse = {
  Search?: ApiMovieSummary[]
  totalResults?: string
  Response: string
  Error?: string
}

export type MovieComment = {
  id: string
  movieId: string
  name: string
  text: string
  createdAt: string
}
