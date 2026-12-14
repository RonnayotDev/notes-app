import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { api } from '../lib/api'
import type { Note } from '../types'
import NoteForm from '../components/NoteForm'

function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  useEffect(() => {
    api<{ notes: Note[] }>('/api/notes')
      .then((data) => setNotes(data.notes))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }
  async function handleCreate(title: string, content: string) {
    const data = await api<{ note: Note }>('/api/notes', {
      method: 'POST',
      body: JSON.stringify({ title, content }),
    })
    setNotes((prev) => [data.note, ...prev])
  }
  async function handleUpdate(id: number, title: string, content: string) {
    const data = await api<{ note: Note }>(`/api/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content }),
    })
    setNotes((prev) => [data.note, ...prev.filter((n) => n.id !== id)])
    setEditingId(null)
  }

  async function handleDelete(id: number) {
    if (!confirm('ลบโน้ตนี้ใช่ไหม?')) return
    try {
      await api(`/api/notes/${id}`, { method: 'DELETE' })
      setNotes((prev) => prev.filter((n) => n.id !== id))
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-slate-800">โน้ตของฉัน</h1>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-slate-600">สวัสดี {user?.name}</span>
            <button onClick={handleLogout} className="text-sm text-red-600 hover:underline">
              ออกจากระบบ
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4">
        <div className="mb-6">
          <NoteForm submitLabel="เพิ่มโน้ต" onSubmit={handleCreate} />
        </div>
        {loading && <p className="text-slate-500">กำลังโหลด...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && notes.length === 0 && (
          <p className="text-slate-500">ยังไม่มีโน้ตเลย</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) =>
            editingId === note.id ? (
              <NoteForm
                key={note.id}
                initialTitle={note.title}
                initialContent={note.content}
                submitLabel="บันทึก"
                onSubmit={(title, content) => handleUpdate(note.id, title, content)}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div key={note.id} className="bg-white rounded-xl shadow p-4 flex flex-col">
                <h2 className="font-semibold text-slate-800">{note.title}</h2>
                <p className="text-slate-600 text-sm mt-2 whitespace-pre-line line-clamp-3">
                  {note.content}
                </p>
                <div className="mt-auto pt-3 flex items-center justify-between">
                  <p className="text-xs text-slate-400">
                    {new Date(note.updated_at).toLocaleString('th-TH')}
                  </p>
                  <div className="flex gap-3 text-sm">
                    <button onClick={() => setEditingId(note.id)} className="text-blue-600 hover:underline">
                      แก้ไข
                    </button>
                    <button onClick={() => handleDelete(note.id)} className="text-red-600 hover:underline">
                      ลบ
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </main>
    </div>
  )
}

export default NotesPage