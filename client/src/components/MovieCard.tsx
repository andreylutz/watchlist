import { Clapperboard } from 'lucide-react'
import type { Movie } from '../types/movie'

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <li className="movie">
      <span className="movie-icon"><Clapperboard aria-hidden="true" size={23} /></span>
      <span className="movie-title">{movie.title}</span>
      <span className="number">#{String(movie.id).padStart(2, '0')}</span>
    </li>
  )
}
