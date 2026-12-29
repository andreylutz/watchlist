import 'reflect-metadata'
import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { NestFactory } from '@nestjs/core'
import { AppModule } from '../src/app.module'

test('GET и POST сохраняют коллекцию только после корректного POST', async (t) => {
  const app = await NestFactory.create(AppModule, { logger: false })
  t.after(() => app.close())
  await app.listen(0, '127.0.0.1')
  const url = (await app.getUrl()) + '/movies'
  const post = (body: unknown) => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const list = async () => {
    const response = await fetch(url)
    assert.equal(response.status, 200)
    return response.json()
  }

  assert.deepEqual(await list(), [])
  const blank = await post({ title: ' \t\n ' })
  assert.equal(blank.status, 400)
  assert.deepEqual(await list(), [])

  const first = { id: 1, title: 'Дюна' }
  const created = await post({ title: '  Дюна  ', id: 99 })
  assert.equal(created.status, 201)
  assert.deepEqual(await created.json(), first)
  for (const body of [{}, { title: '' }, { title: '   ' }, { title: null },
                      { title: 1 }, { title: ['фильм'] }]) {
    const invalid = await post(body)
    assert.equal(invalid.status, 400)
    assert.match((await invalid.json()).message, /название фильма/)
    assert.deepEqual(await list(), [first])
  }
  const second = { id: 2, title: 'Начало' }
  assert.deepEqual(await (await post({ title: 'Начало' })).json(), second)
  assert.deepEqual(await list(), [first, second])
})
