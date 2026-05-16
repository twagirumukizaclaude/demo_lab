import { useState, useEffect } from 'react'

function NoteForm({ onSubmit, editing, onCancel }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  // When 'editing' changes, pre-fill the form
  useEffect(() => {
    if (editing) {
      setTitle(editing.title)
      setContent(editing.content)
    } else {
      setTitle('')
      setContent('')
    }
  }, [editing])

  const handleSubmit = (e) => {
    e.preventDefault() // Prevent page reload

    if (!title.trim() || !content.trim()) return // Validate

    onSubmit(title, content) // Call parent function

    setTitle('')
    setContent('')
  }

  return (
    <form onSubmit={handleSubmit} className='note-form'>
      <h2>{editing ? 'Edit Note' : 'Add New Note'}</h2>

      <input
        type='text'
        placeholder='Note title...'
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder='Write your note here...'
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={4}
        required
      />

      <div className='form-buttons'>
        <button type='submit'>
          {editing ? 'Update Note' : 'Add Note'}
        </button>
        {editing && (
          <button type='button' className='cancel' onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default NoteForm
