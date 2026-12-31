const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const notesDisplay = document.getElementById("notes-display")

let notes = []

function refreshNotes() {
    notesDisplay.innerHTML = ""
    for (object of notes) {
        notesDisplay.innerHTML += `<div id="${object.id}">${object.content}<button onclick="updateExistingNote(this)">Edit</button><button onclick="deleteNote(this)">Delete</button></div>`
    }
}

submitUpdatedNoteBtn.addEventListener("click", () => {
    const newNoteObject = {
        id: Date.now(),
        content: noteContentInput.value
    }
    notes.push(newNoteObject)
    refreshNotes()
})