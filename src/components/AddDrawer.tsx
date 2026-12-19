import { useState } from 'react'
import { Drawer } from 'vaul'
import { toast } from 'sonner'
import { Plus } from 'lucide-react'
import type { Bookmark } from '../types'

interface Props { onAdd: (b: Omit<Bookmark, 'id' | 'createdAt'>) => void; open: boolean; setOpen: (v: boolean) => void }

export default function AddDrawer({ onAdd, open, setOpen }: Props) {
  const [url, setUrl] = useState(''); const [title, setTitle] = useState(''); const [tag, setTag] = useState('')
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    let full = url.trim()
    if (!/^https?:\/\//.test(full)) full = 'https://' + full
    try { new URL(full) } catch { return toast.error('Некоректне посилання') }
    onAdd({ url: full, title: title.trim() || new URL(full).hostname, tag: tag.trim() || 'інше' })
    toast.success('Закладку збережено')
    setUrl(''); setTitle(''); setTag(''); setOpen(false)
  }
  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger className="btn flex items-center gap-2"><Plus size={16} />Додати</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/60" />
        <Drawer.Content className="fixed bottom-0 inset-x-0 md:max-w-md md:mx-auto bg-panel border border-line rounded-t-2xl p-5">
          <Drawer.Title className="text-lg font-semibold mb-3">Нова закладка</Drawer.Title>
          <form onSubmit={submit} className="grid gap-3">
            <input className="field" autoFocus placeholder="Посилання" value={url} onChange={e => setUrl(e.target.value)} required />
            <input className="field" placeholder="Назва (необов'язково)" value={title} onChange={e => setTitle(e.target.value)} />
            <input className="field" placeholder="Тег, напр. дизайн" value={tag} onChange={e => setTag(e.target.value)} />
            <button className="btn">Зберегти</button>
          </form>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
