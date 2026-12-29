import { Search, X } from 'lucide-react'
import { useRef } from 'react'

interface Props {
  query: string
  onChange: (value: string) => void
}

export function MovieSearch({ query, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="field search" role="search">
      <Search size={19} aria-hidden="true" />
      <input ref={input} placeholder="Поиск по списку" aria-label="Поиск по списку"
        value={query} onChange={event => onChange(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Escape') onChange('')
        }} />
      {query && <button aria-label="Очистить поиск" onClick={() => {
        onChange('')
        input.current?.focus()
      }}><X size={18} /></button>}
    </div>
  )
}
