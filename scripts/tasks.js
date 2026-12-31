
const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const notesContainer = document.getElementById("notes-container")
const updateNoteContainerHeader = document.getElementById("update-contaniner-heading")
let notes = {}
let activeNote = {}

function refreshNotes() {
    notesContainer.innerHTML = ""
    for (const [id, object] of Object.entries(notes)) {
        notesContainer.innerHTML += `<div id="${id}" class="displayed-note">
            <p>${object.content}</p>
            <button class="button" onclick="editNote(this)">Edit</button>
            <button class="button" onclick="deleteNote(this)">Delete</button>
        </div>`
    }
}

function updateActiveNote(element) {
    activeNote = {
        id: element.parentElement.id,
        content: notes[element.parentElement.id].content
    }
}

function revealUpdateNoteContainer(heading, buttonLabel) {
    updateNoteContainer.hidden = false
    updateNoteContainerHeader.textContent = heading
    submitUpdatedNoteBtn.textContent = buttonLabel
}

function addNote() {
    activeNote = {}
    revealUpdateNoteContainer("Add note", "Add")
    
}

function editNote(element) {
    updateActiveNote(element)
    revealUpdateNoteContainer("Edit note", "Update")
}


function updateNote(mode, activeNote) {
    if (mode==="add") {
        const newNoteObject = {
            content: noteContentInput.value
        }
        notes[Date.now()] = newNoteObject
    } else if (mode==="edit") {
        const updatedNoteObject = {
            content: noteContentInput.value
        }
        notes[activeNote.id] = updatedNoteObject
        activeNote = {}
    }
    refreshNotes()
    updateNoteContainer.hidden = true
}

addNotesBtn.addEventListener("click", addNote)

submitUpdatedNoteBtn.addEventListener("click", () => {
    if (Object.keys(activeNote).length === 0) {
        updateNote("add")
    } else {
        updateNote("edit", activeNote)
    }
    
})