import { useEffect, useState } from 'react'
import { CircleHelp, RefreshCw, WifiOff } from 'lucide-react'
import { createMovie, getMovies } from './api/movies'
import { MovieForm } from './components/MovieForm'
import { MovieList } from './components/MovieList'
import { MovieSearch } from './components/MovieSearch'
import type { Movie } from './types/movie'

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    getMovies(signal).then(data => {
      if (signal.aborted) return
      setMovies(data)
      setStatus('ready')
    }).catch(() => {
      if (!signal.aborted) setStatus('error')
    })
    return () => controller.abort()
  }, [attempt])

  function reloadMovies() {
    setStatus('loading')
    setAttempt(current => current + 1)
  }

  async function addMovie(title: string) {
    const movie = await createMovie(title)
    // После перезапуска NestJS может повторно выдать ID из старого списка.
    if (movies.some(item => item.id === movie.id)) {
      reloadMovies()
    } else {
      setMovies(current => [...current, movie])
    }
    setQuery('')
  }

  const search = query.trim().toLowerCase()
  const visible = movies.filter(movie => movie.title.toLowerCase().includes(search))

  return (
    <>
      <header>
        <div className="container bar">
          <div className="brand"><img src="/mark.svg" alt="" width="37" height="37" />Watchlist</div>
          <button className="help" popoverTarget="about"><CircleHelp size={18} />О списке</button>
          <div id="about" popover="auto">
            <h2>Как хранится список</h2>
            <p>Фильмы остаются в списке после обновления страницы.
              При перезапуске сервера список очищается.</p>
            <button className="primary" popoverTarget="about" popoverTargetAction="hide">Понятно</button>
          </div>
        </div>
      </header>
      <main className="container">
        <section className="hero">
          <div className="intro">
            <h1>Мой список фильмов</h1>
            <p>Сохраняйте идеи для следующего киновечера.</p>
            <MovieForm onAdd={addMovie} ready={status === 'ready'} />
          </div>
        </section>

        <section aria-labelledby="movies-heading">
          <div className="toolbar">
            <h2 id="movies-heading">Фильмы
              {status === 'ready' && <span className="count" aria-live="polite">
                {search ? `${visible.length} из ${movies.length}` : movies.length}
              </span>}
            </h2>
            {status === 'ready' && <MovieSearch query={query} onChange={setQuery} />}
          </div>
          {status === 'loading' && <div className="loading" role="status">Загружаем фильмы…</div>}
          {status === 'error' && <div className="empty" role="alert">
            <WifiOff size={40} />
            <h3>Не удалось загрузить фильмы</h3>
            <p>Проверьте соединение с сервером и повторите загрузку.</p>
            <button className="primary" onClick={reloadMovies}><RefreshCw size={17} /> Повторить</button>
          </div>}
          {status === 'ready' && <MovieList movies={visible} searching={Boolean(search)} />}
        </section>
      </main>
    </>
  )
}
