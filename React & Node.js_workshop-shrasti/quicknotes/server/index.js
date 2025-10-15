// server/index.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage
let notes = [];
let idCounter = 1;

// Routes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.post("/api/notes", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Note text is required" });

  const newNote = { id: idCounter++, text };
  notes.push(newNote);
  res.status(201).json(newNote);
});

app.delete("/api/notes/:id", (req, res) => {
  const noteId = parseInt(req.params.id);
  notes = notes.filter(note => note.id !== noteId);
  res.status(200).json({ message: "Note deleted successfully" });
});

// Start server
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
