import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common'
import type { CreateMovieDto } from './dto/create-movie.dto'

@Injectable()
export class CreateMoviePipe implements PipeTransform<unknown, CreateMovieDto> {
  transform(body: unknown): CreateMovieDto {
    if (!body || typeof body !== 'object' || !('title' in body) ||
        typeof body.title !== 'string' || !body.title.trim()) {
      throw new BadRequestException('Введите название фильма')
    }
    return { title: body.title.trim() }
  }
}
