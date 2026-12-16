import type { Habit } from '../types'
import { getLastNDays, getStreak, toDateKey } from '../lib/dates'

type HabitCardProps = {
  habit: Habit
  onToggleToday: (id: string) => void
}

export default function HabitCard({ habit, onToggleToday }: HabitCardProps) {
  const today = toDateKey(new Date())
  const doneToday = habit.completedDates.includes(today)
  const streak = getStreak(habit.completedDates)
  const week = getLastNDays(7)

  return (
    <article className="rounded-3xl bg-white/70 p-5 shadow-sm ring-1 ring-black/5 backdrop-blur-xl transition hover:shadow-md">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f5f7] text-2xl">
            {habit.emoji}
          </span>
          <div>
            <h2 className="text-[17px] font-semibold tracking-tight">{habit.name}</h2>
            <p className="text-sm text-[#6e6e73]">
              {streak > 0 ? `🔥 ${streak} day streak` : 'Start your streak today'}
            </p>
          </div>
        </div>

        <button
          onClick={() => onToggleToday(habit.id)}
          aria-label={doneToday ? `Unmark ${habit.name}` : `Mark ${habit.name} done`}
          aria-pressed={doneToday}
          className={`flex h-11 w-11 items-center justify-center rounded-full text-lg font-medium transition active:scale-90 ${
            doneToday
              ? 'bg-[#34c759] text-white'
              : 'bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e8e8ed]'
          }`}
        >
          ✓
        </button>
      </div>

      <div className="mt-5 flex gap-2">
        {week.map((day) => (
          <span
            key={day}
            title={day}
            className={`h-2 flex-1 rounded-full ${
              habit.completedDates.includes(day) ? 'bg-[#34c759]' : 'bg-[#e8e8ed]'
            }`}
          />
        ))}
      </div>
    </article>
  )
}