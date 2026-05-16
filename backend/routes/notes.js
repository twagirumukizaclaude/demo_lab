const express = require('express');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// --- In-memory database (just an array for now) ---
let notes = [
  {
    id: uuidv4(),
    title: 'Welcome!',
    content: 'This is your first note. Click edit to change it.',
    createdAt: new Date()
  }
];

// GET /api/notes – return all notes
router.get('/', (req, res) => {
  res.json(notes);
});

// GET /api/notes/:id – return one note
router.get('/:id', (req, res) => {
  const note = notes.find(n => n.id === req.params.id);
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

// POST /api/notes – create a new note
router.post('/', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content)
    return res.status(400).json({ error: 'Title and content are required' });

  const newNote = {
    id: uuidv4(),
    title,
    content,
    createdAt: new Date()
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// PUT /api/notes/:id – update a note
router.put('/:id', (req, res) => {
  const index = notes.findIndex(n => n.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Note not found' });

  notes[index] = {
    ...notes[index],
    ...req.body,
    updatedAt: new Date()
  };
  res.json(notes[index]);
});

// DELETE /api/notes/:id – delete a note
router.delete('/:id', (req, res) => {
  notes = notes.filter(n => n.id !== req.params.id);
  res.json({ message: 'Note deleted successfully' });
});

module.exports = router;
