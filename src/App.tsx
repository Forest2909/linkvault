import { useMemo, useState } from 'react'
import { Toaster, toast } from 'sonner'
import { ExternalLink, Search, Trash2 } from 'lucide-react'
import AddDrawer from './components/AddDrawer'
import CommandPalette from './components/CommandPalette'
import { useBookmarks } from './useBookmarks'

export default function App() {
  const { items, add, remove } = useBookmarks()
  const [tag, setTag] = useState('усі')
  const [addOpen, setAddOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const tags = useMemo(() => ['усі', ...new Set(items.map(i => i.tag))], [items])
  const shown = tag === 'усі' ? items : items.filter(i => i.tag === tag)

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <header className="flex items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold">Link<span className="text-accent">vault</span></h1>
        <div className="flex gap-2">
          <button onClick={() => setCmdOpen(true)} className="field !w-auto flex items-center gap-2 text-slate-400" aria-label="Пошук">
            <Search size={16} /><span className="hidden sm:inline">Пошук</span>
            <kbd className="hidden sm:inline text-xs border border-line rounded px-1">Ctrl K</kbd>
          </button>
          <AddDrawer onAdd={add} open={addOpen} setOpen={setAddOpen} />
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-3">
        {tags.map(t => (
          <button key={t} onClick={() => setTag(t)}
            className={`px-3 py-1 rounded-full border text-sm whitespace-nowrap ${t === tag ? 'bg-accent text-ink border-accent' : 'border-line text-slate-400'}`}>{t}</button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="text-center text-slate-500 py-16">Поки порожньо. Натисни «Додати» або Ctrl K.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {shown.map(i => (
            <li key={i.id} className="card p-4 flex flex-col gap-2">
              <a href={i.url} target="_blank" rel="noopener noreferrer" className="font-medium flex items-center gap-2 hover:text-accent">
                {i.title}<ExternalLink size={14} />
              </a>
              <span className="text-xs text-slate-500 truncate">{i.url}</span>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-accent">#{i.tag}</span>
                <button aria-label="Видалити" className="text-slate-500 hover:text-red-400"
                  onClick={() => { remove(i.id); toast('Закладку видалено') }}><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <CommandPalette items={items} open={cmdOpen} setOpen={setCmdOpen} onAddNew={() => setAddOpen(true)} />
      <Toaster theme="dark" position="bottom-center" />
    </main>
  )
}
