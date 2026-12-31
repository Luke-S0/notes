
const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const notesContainer = document.getElementById("notes-container")

let notes = {}
let activeNote = {}

function refreshNotes() {
    notesContainer.innerHTML = ""
    for (const note of notes) {
        notesContainer.innerHTML += `<div id="${note.id}">${note.content}<button onclick="updateExistingNote(this)">Edit</button><button onclick="deleteNote(this)">Delete</button></div>`
    }
}

function updateExistingNote(element) {
    activeNote = notes[element.parentElement.id]
}

function updateNote(mode, activeNote) {
    if (mode==="add") {
        const newNoteObject = {
            content: noteContentInput.value
        }
        notes[Date.now()] = newNoteObject
        refreshNotes()
    } else if (mode==="edit") {
        for (const note of notes) {
            if (note.id === activeNote.id) {
                note.content = activeNote.content
            }
        }
        activeNote = {}
    }
}

submitUpdatedNoteBtn.addEventListener("click", () => {
    if (activeNote == {}) {
        updateNote("add")
    } else {
        updateNote("edit", activeNote)
    }
    
})