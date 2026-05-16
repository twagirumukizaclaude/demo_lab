# Notes App

A full-stack Notes application built with Express.js backend and React frontend.

## Project Structure

```
notes-app/
├── backend/              # Express.js API server
│   ├── routes/
│   │   └── notes.js     # Notes CRUD routes
│   ├── package.json
│   └── server.js        # Main server file
├── frontend/            # React + Vite application
│   ├── src/
│   │   ├── components/
│   │   │   ├── NoteForm.jsx
│   │   │   └── NoteCard.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
└── .gitignore
```

## Features

- ✨ Create new notes with title and content
- 📝 Edit existing notes
- 🗑️ Delete notes with confirmation
- 📱 Responsive grid layout
- 🎨 Clean and modern UI
- 🔄 Real-time updates

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## Running the Application

You need to run both the backend and frontend servers.

### Start Backend Server (Terminal 1)

```bash
cd backend
npm run dev
```

The backend will start at `http://localhost:5000`

### Start Frontend Server (Terminal 2)

```bash
cd frontend
npm run dev
```

The frontend will start at `http://localhost:5173`

## API Endpoints

- `GET /api/notes` - Get all notes
- `GET /api/notes/:id` - Get a single note
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

## Technologies Used

### Backend
- Express.js - Web framework
- CORS - Cross-origin resource sharing
- UUID - Unique ID generation
- Nodemon - Auto-restart server

### Frontend
- React - UI library
- Vite - Build tool and dev server
- CSS3 - Styling

## Notes

- The backend uses an in-memory array to store notes (data is lost on server restart)
- For production, consider using a database like MongoDB or PostgreSQL
- CORS is enabled for local development

## License

MIT
