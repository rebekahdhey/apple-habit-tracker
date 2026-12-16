import { useState } from 'react'
import type { Habit } from './types'
import { toDateKey } from './lib/dates'
import HabitCard from './components/HabitCard'
import AddHabitForm from './components/AddHabitForm'

const EMOJIS = ['💻', '📚', '🏃', '🧘', '💧', '🎨', '🎧', '🌱']

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([
    { id: crypto.randomUUID(), name: 'Commit to GitHub', emoji: '💻', completedDates: [] },
  ])

  const addHabit = (name: string) => {
    setHabits((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name,
        emoji: EMOJIS[prev.length % EMOJIS.length],
        completedDates: [],
      },
    ])
  }

  const toggleToday = (id: string) => {
    const today = toDateKey(new Date())
    setHabits((prev) =>
      prev.map((h) =>
        h.id !== id
          ? h
          : {
              ...h,
              completedDates: h.completedDates.includes(today)
                ? h.completedDates.filter((d) => d !== today)
                : [...h.completedDates, today],
            },
      ),
    )
  }

  return (
    <main className="mx-auto min-h-screen max-w-xl px-5 py-16">
      <header className="mb-10">
        <p className="text-sm font-medium text-[#6e6e73]">
          {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight">Habits</h1>
      </header>

      <div className="mb-8">
        <AddHabitForm onAdd={addHabit} />
      </div>

      <section className="flex flex-col gap-4">
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} onToggleToday={toggleToday} />
        ))}
        {habits.length === 0 && (
          <p className="py-12 text-center text-[#86868b]">No habits yet. Add your first one above.</p>
        )}
      </section>
    </main>
  )
}