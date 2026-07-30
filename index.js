const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let notes = [];
let id = 1;

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to the Notes API!");
});

// Get all notes
app.get("/notes", (req, res) => {
    res.json(notes);
});

// Get one note
app.get("/notes/:id", (req, res) => {
    const note = notes.find(n => n.id === Number(req.params.id));

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);
});

// Create note
app.post("/notes", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
        });
    }

    const note = {
        id: id++,
        title,
        content
    };

    notes.push(note);

    res.status(201).json(note);
});

// Update note
app.put("/notes/:id", (req, res) => {
    const note = notes.find(n => n.id === Number(req.params.id));

    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;

    res.json(note);
});

// Delete note
app.delete("/notes/:id", (req, res) => {
    notes = notes.filter(n => n.id !== Number(req.params.id));

    res.json({
        message: "Note deleted"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});