import { useState, useEffect } from 'react'
import NoteForm from './components/NoteForm'
import NoteCard from './components/NoteCard'
import './App.css'

const API_URL = 'https://demo-lab.onrender.com/api/notes'

function App() {
  const [notes, setNotes] = useState([]) // all notes
  const [editing, setEditing] = useState(null) // note being edited
  const [loading, setLoading] = useState(true) // loading state
  const [error, setError] = useState('') // error message

  // Fetch all notes when the page loads
  useEffect(() => {
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      setNotes(data)
    } catch (err) {
      setError('Cannot connect to the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  // Create a new note
  const createNote = async (title, content) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })
    const newNote = await response.json()
    setNotes(prev => [newNote, ...prev]) // add to top of list
  }

  // Update an existing note
  const updateNote = async (id, title, content) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })
    const updated = await response.json()
    setNotes(prev => prev.map(n => n.id === id ? updated : n))
    setEditing(null) // close edit mode
  }

  // Delete a note
  const deleteNote = async (id) => {
    if (!window.confirm('Delete this note?')) return
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    setNotes(prev => prev.filter(n => n.id !== id))
  }

  // Render
  return (
    <div className='app'>
      <header className='app-header'>
        <h1>📝 My Notes App</h1>
        <span>{notes.length} note{notes.length !== 1 ? 's' : ''}</span>
      </header>

      <main className='app-main'>
        <NoteForm
          onSubmit={editing ? (t, c) => updateNote(editing.id, t, c) : createNote}
          editing={editing}
          onCancel={() => setEditing(null)}
        />

        {loading && <p className='status'>Loading notes...</p>}
        {error && <p className='error'>{error}</p>}

        <div className='notes-grid'>
          {notes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={() => setEditing(note)}
              onDelete={() => deleteNote(note.id)}
            />
          ))}
        </div>

        {!loading && notes.length === 0 && (
          <p className='empty'>No notes yet. Add your first one above!</p>
        )}
      </main>
    </div>
  )
}

export default App
