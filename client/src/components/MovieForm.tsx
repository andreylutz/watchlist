import { useState, type FormEvent } from 'react'
import { CircleAlert, Film, Plus } from 'lucide-react'

interface Props {
  onAdd: (title: string) => Promise<void>
  ready: boolean
}

export function MovieForm({ onAdd, ready }: Props) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) {
      setError('Введите название фильма')
      return
    }
    setError('')
    try {
      await onAdd(title.trim())
      setTitle(current => current === title ? '' : current)
    } catch {
      setError('Не удалось добавить фильм. Проверьте соединение и попробуйте снова.')
    }
  }

  return (
    <form onSubmit={submit} aria-label="Добавление фильма">
      <div className="entry">
        <label className="field">
          <Film size={21} aria-hidden="true" />
          <input value={title} aria-label="Название фильма" placeholder="Название фильма"
            aria-invalid={Boolean(error)} aria-describedby={error ? 'form-error' : undefined}
            onChange={event => {
              setTitle(event.target.value)
              setError('')
            }} />
        </label>
        <button className="primary" type="submit" disabled={!ready}>
          <Plus size={21} aria-hidden="true" /> Добавить
        </button>
      </div>
      {error && <p className="error" id="form-error" role="alert">
        <CircleAlert size={18} aria-hidden="true" />{error}
      </p>}
    </form>
  )
}
