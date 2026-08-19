import type { Movie } from '../types/movie'

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <img
        className="movie-card__poster"
        src={movie.poster}
        alt={`${movie.title} poster`}
        loading="lazy"
      />
      <div className="movie-card__body">
        <h2 className="movie-card__title">{movie.title}</h2>
        <p className="movie-card__meta">
          <span>{movie.year}</span>
          <span className="movie-card__type">{movie.type}</span>
        </p>
      </div>
    </article>
  )
}
