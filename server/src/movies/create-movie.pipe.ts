import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common'
import type { CreateMovieDto } from './dto/create-movie.dto'

@Injectable()
export class CreateMoviePipe implements PipeTransform<unknown, CreateMovieDto> {
  transform(body: unknown): CreateMovieDto {
    const rawTitle = body && typeof body === 'object' && 'title' in body
      ? body.title
      : undefined
    const title = typeof rawTitle === 'string' ? rawTitle.trim() : ''

    if (!title) {
      throw new BadRequestException('Введите название фильма')
    }
    return { title }
  }
}
