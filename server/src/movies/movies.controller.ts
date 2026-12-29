import { Body, Controller, Get, Post } from '@nestjs/common'
import { CreateMoviePipe } from './create-movie.pipe'
import type { CreateMovieDto } from './dto/create-movie.dto'
import { MoviesService } from './movies.service'

@Controller('movies')
export class MoviesController {
  constructor(private readonly movies: MoviesService) {}

  @Get()
  findAll() {
    return this.movies.findAll()
  }

  @Post()
  create(@Body(CreateMoviePipe) movie: CreateMovieDto) {
    return this.movies.create(movie.title)
  }
}
