const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const notesDisplay = document.getElementById("notes-display")

let notes = []

function refreshNotes() {
    notesDisplay.inner
    for (object of notes) {
        notesDisplay.innerHTML += `${object.content}`
    }
}

submitUpdatedNoteBtn.addEventListener("click", () => {
    const newNoteObject = {
        content: noteContentInput.value
    }
    notes.push(newNoteObject)
    refreshNotes()
})