export const toDateKey = (date: Date): string => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const getLastNDays = (n: number, today = new Date()): string[] =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (n - 1 - i))
    return toDateKey(d)
  })

export const getStreak = (completedDates: string[], today = new Date()): number => {
  const done = new Set(completedDates)
  const cursor = new Date(today)

  // If today isn't done yet, the streak is still alive from yesterday
  if (!done.has(toDateKey(cursor))) cursor.setDate(cursor.getDate() - 1)

  let streak = 0
  while (done.has(toDateKey(cursor))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}