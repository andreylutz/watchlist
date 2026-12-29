import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { MoviesService } from '../src/movies/movies.service'

test('Новая коллекция пуста', () => {
  assert.deepEqual(new MoviesService().findAll(), [])
})

test('Сервис сохраняет фильмы и выдаёт последовательные ID', () => {
  const service = new MoviesService()
  const first = service.create('Начало')
  const second = service.create('Дюна')
  assert.deepEqual(first, { id: 1, title: 'Начало' })
  assert.deepEqual(second, { id: 2, title: 'Дюна' })
  assert.deepEqual(service.findAll(), [first, second])
  assert.deepEqual(new MoviesService().findAll(), [])
})
