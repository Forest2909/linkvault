import { useEffect, useState } from 'react'
import type { Bookmark } from './types'
const KEY = 'linkvault:items'
const load = (): Bookmark[] => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') } catch { return [] }
}
export function useBookmarks() {
  const [items, setItems] = useState<Bookmark[]>(load)
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])
  const add = (b: Omit<Bookmark, 'id' | 'createdAt'>) =>
    setItems(p => [{ ...b, id: crypto.randomUUID(), createdAt: Date.now() }, ...p])
  const remove = (id: string) => setItems(p => p.filter(i => i.id !== id))
  return { items, add, remove }
}
