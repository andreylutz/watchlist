import { SearchX, Tickets } from 'lucide-react'
import type { Movie } from '../types/movie'
import { MovieCard } from './MovieCard'

interface Props {
  movies: Movie[]
  searching: boolean
}

export function MovieList({ movies, searching }: Props) {
  if (movies.length === 0) {
    return (
      <div className="empty" role="status">
        <span className="empty-icon">
          {searching ? <SearchX size={42} /> : <Tickets size={48} />}
        </span>
        <h3>{searching ? 'Ничего не найдено' : 'Ваш список пока пуст'}</h3>
        <p>{searching ? 'Попробуйте другое название или очистите поиск.'
          : 'Добавьте первый фильм, который хотите посмотреть.'}</p>
      </div>
    )
  }
  return <ul>{movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}</ul>
}
