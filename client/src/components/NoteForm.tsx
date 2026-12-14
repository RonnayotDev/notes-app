import { useState } from 'react'
import type { FormEvent } from 'react'

type NoteFormProps = {
  initialTitle?: string
  initialContent?: string
  submitLabel: string
  onSubmit: (title: string, content: string) => Promise<void>
  onCancel?: () => void
}

function NoteForm({
  initialTitle = '',
  initialContent = '',
  submitLabel,
  onSubmit,
  onCancel,
}: NoteFormProps) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!title.trim()) {
      setError('กรุณาใส่หัวข้อ')
      return
    }
    setError('')
    setSaving(true)
    try {
      await onSubmit(title, content)
      setTitle('')
      setContent('')
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-4 space-y-3">
      {error && <p className="text-sm text-red-600">{error}</p>}
      <input
        type="text"
        placeholder="หัวข้อ"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border border-slate-300 rounded-lg px-3 py-2 font-semibold"
      />
      <textarea
        placeholder="เขียนอะไรก็ได้..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        className="w-full border border-slate-300 rounded-lg px-3 py-2"
      />
      <div className="flex justify-end gap-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100">
            ยกเลิก
          </button>
        )}
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
        >
          {saving ? 'กำลังบันทึก...' : submitLabel}
        </button>
      </div>
    </form>
  )
}

export default NoteForm