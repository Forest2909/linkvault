import { useEffect } from 'react'
import { Command } from 'cmdk'
import type { Bookmark } from '../types'

interface Props { items: Bookmark[]; open: boolean; setOpen: (v: boolean) => void; onAddNew: () => void }

export default function CommandPalette({ items, open, setOpen, onAddNew }: Props) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setOpen(!open) } }
    document.addEventListener('keydown', h); return () => document.removeEventListener('keydown', h)
  }, [open, setOpen])
  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/60 flex items-start justify-center pt-24 px-4 z-50" onClick={() => setOpen(false)}>
      <Command className="w-full max-w-lg" onClick={e => e.stopPropagation()} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
        <Command.Input autoFocus placeholder="Шукати закладки або дію…" />
        <Command.List className="max-h-80 overflow-auto">
          <Command.Empty className="p-4 text-slate-500">Нічого не знайдено</Command.Empty>
          <Command.Item onSelect={() => { setOpen(false); onAddNew() }}>＋ Додати закладку</Command.Item>
          {items.map(i => (
            <Command.Item key={i.id} value={`${i.title} ${i.tag} ${i.url}`}
              onSelect={() => { window.open(i.url, '_blank', 'noopener'); setOpen(false) }}>
              {i.title} <span className="text-slate-500 text-sm">· {i.tag}</span>
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </div>
  )
}
