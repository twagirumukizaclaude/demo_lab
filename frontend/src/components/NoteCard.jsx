function NoteCard({ note, onEdit, onDelete }) {
  const date = new Date(note.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })

  return (
    <div className='note-card'>
      <div className='card-body'>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <small>Created: {date}</small>
      </div>
      <div className='card-actions'>
        <button onClick={onEdit} className='edit'>Edit Or Save</button>
        <button onClick={onDelete} className='delete'>Delete</button>
      </div>
    </div>
  )
}

export default NoteCard
