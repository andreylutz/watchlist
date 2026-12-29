import type { Movie } from '../types/movie'

const endpoint = '/api/movies'

async function request<T>(options: RequestInit): Promise<T> {
  const response = await fetch(endpoint, options)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  return response.json()
}

export function getMovies(signal?: AbortSignal): Promise<Movie[]> {
  return request<Movie[]>({ signal })
}

export function createMovie(title: string): Promise<Movie> {
  return request<Movie>({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
}
