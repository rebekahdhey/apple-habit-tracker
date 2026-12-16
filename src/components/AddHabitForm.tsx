import { useState } from 'react'
import type { FormEvent } from 'react'

type AddHabitFormProps = {
  onAdd: (name: string) => void
}

export default function AddHabitForm({ onAdd }: AddHabitFormProps) {
  const [name, setName] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setName('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="New habit, e.g. Read 10 pages"
        className="min-w-0 flex-1 rounded-2xl bg-white px-4 py-3 text-[15px] shadow-sm ring-1 ring-black/5 outline-none transition placeholder:text-[#86868b] focus:ring-2 focus:ring-[#0071e3]"
      />
      <button
        type="submit"
        className="rounded-2xl bg-[#0071e3] px-5 py-3 text-[15px] font-medium text-white transition hover:bg-[#0077ed] active:scale-95"
      >
        Add
      </button>
    </form>
  )
}