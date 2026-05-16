const express = require('express');
const cors = require('cors');
const notesRouter = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Parse JSON request bodies

// --- Routes ---
app.use('/api/notes', notesRouter);

// --- Health check ---
app.get('/', (req, res) => {
  res.json({ message: 'Notes API is running!' });
});

app.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});
