import { Injectable } from '@nestjs/common'
import type { Movie } from './movie.interface'

@Injectable()
export class MoviesService {
  private readonly movies: Movie[] = []
  private nextId = 1

  findAll(): readonly Movie[] {
    return this.movies
  }

  create(title: string): Movie {
    const movie = { id: this.nextId++, title }
    this.movies.push(movie)
    return movie
  }
}
