
const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const notesContainer = document.getElementById("notes-container")

let notes = {}
let activeNote = {}

function refreshNotes() {
    notesContainer.innerHTML = ""
    for (const [id, object] of Object.entries(notes)) {
        notesContainer.innerHTML += `<div id="${id}">${object.content}<button onclick="updateExistingNote(this)">Edit</button><button onclick="deleteNote(this)">Delete</button></div>`
    }
}

function updateExistingNote(element) {
    activeNote = {
        id: element.parentElement.id,
        content: notes[element.parentElement.id].content
    }

    return activeNote
}

function updateNote(mode, activeNote) {
    if (mode==="add") {
        const newNoteObject = {
            content: noteContentInput.value
        }
        notes[Date.now()] = newNoteObject
        refreshNotes()
    } else if (mode==="edit") {
        notes[activeNote.id].content = noteContentInput.value
        activeNote = {}
    }
}

submitUpdatedNoteBtn.addEventListener("click", () => {
    if (Object.keys(activeNote).length === 0) {
        updateNote("add")
    } else {
        updateNote("edit", activeNote)
    }
    
})