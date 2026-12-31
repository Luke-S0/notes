
const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const noteTitleInput = document.getElementById("title")
const noteColourInput = document.getElementById("colour")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const dismissUpdatedNoteBtn = document.getElementById("dismiss-update-container")
const notesContainer = document.getElementById("notes-container")
const updateNoteContainerHeader = document.getElementById("update-contaniner-heading")
const deletionModal = document.getElementById("confirm-deletion")
const deletionModalTitle = document.getElementById("delete-note-container-note-title")
const deletionModalConfirmBtn = document.getElementById("confirm-delete")
const deletionModalCancelBtn = document.getElementById("cancel-delete")
const metadataModal = document.getElementById("note-metadata")
const metadataModalTitle = document.getElementById("metadata-container-note-title")
const metadataModalDateC = document.getElementById("metadata-container-date-created")
const metadataModalDateM = document.getElementById("metadata-container-date-created")
const metadataModalJSON = document.getElementById("json-for-note")
const metadataModalDismissBtn = document.getElementById("dismiss-metadata")

let notes = JSON.parse(localStorage.getItem("notes")) || {}
let activeNote = {}

const config = {
    defaultNewNoteColour: localStorage.getItem("default-note-colour"),
    sortNotesOldestToNewest: localStorage.getItem("sort-notes-oldest-to-newest")
}

if (!config.defaultNewNoteColour) {
    localStorage.setItem("default-note-colour", "blue")
    config.defaultNewNoteColour = "blue"
}
if (!config.sortNotesOldestToNewest) {
    localStorage.setItem("sort-notes-oldest-to-newest", false)
    config.sortNotesOldestToNewest = false
}

const colours = {
    "red": "#c92a2a",
    "orange": "#d9480f",
    "yellow": "#e67700",
    "green": "#2b8a3e",
    "teal": "#087f5b",
    "cyan": "#0b7285",
    "blue": "#1864ab",
    "violet": "#5f3dc4",
    "grape": "#862e9c",
    "pink": "#a61e4d",
    "gray": "#212529"
};

function refreshNotes() {
    activeNote = {}
    notesContainer.innerHTML = ""
    let notesArray = []
    if (config.sortNotesOldestToNewest) {
        notesArray = Object.entries(notes)
    }
    else {
        notesArray = Object.entries(notes).reverse()
    }
    for (const [id, object] of notesArray) {
        const noteDiv = document.createElement("div")
        noteDiv.classList.add("displayed-note")
        noteDiv.id = id
        noteDiv.style.backgroundColor = `${colours[object.colour]}`
        
        const noteH2 = document.createElement("h2")
        noteH2.textContent = object.title
        noteDiv.appendChild(noteH2)

        const noteP = document.createElement("p")
        noteP.style.whiteSpace = "pre-line"
        noteP.textContent = object.content
        noteDiv.appendChild(noteP)

        const noteEditBtn = document.createElement("button")
        noteEditBtn.classList.add("button")
        noteEditBtn.addEventListener("click", () => {
            editNote(noteEditBtn)
        })
        noteEditBtn.textContent = "Edit"
        noteDiv.appendChild(noteEditBtn)

        const noteDeleteBtn = document.createElement("button")
        noteDeleteBtn.classList.add("button")
        noteDeleteBtn.addEventListener("click", () => {
            triggerDeletionModal(noteDeleteBtn)
        })
        noteDeleteBtn.textContent = "Delete"
        noteDiv.appendChild(noteDeleteBtn)

        const noteDuplicateBtn = document.createElement("button")
        noteDuplicateBtn.classList.add("button")
        noteDuplicateBtn.addEventListener("click", () => {
            duplicateNote(noteDuplicateBtn)
        })
        noteDuplicateBtn.textContent = "Duplicate"
        noteDiv.appendChild(noteDuplicateBtn)
        
        notesContainer.appendChild(noteDiv)
    }
    localStorage.setItem("notes", JSON.stringify(notes))
}

function updateActiveNote(element) {
    activeNote = {
        id: element.parentElement.id,
        title: notes[element.parentElement.id].title,
        content: notes[element.parentElement.id].content,
        colour: notes[element.parentElement.id].colour,
        created: notes[element.parentElement.id].created,
        modified: notes[element.parentElement.id].modified
    }
}

function revealUpdateNoteContainer(heading, buttonLabel, useActiveNote=false) {
    updateNoteContainer.hidden = false
    updateNoteContainerHeader.textContent = heading
    submitUpdatedNoteBtn.textContent = buttonLabel

    if (useActiveNote) {
        noteContentInput.value = activeNote.content
        noteTitleInput.value = activeNote.title
        noteColourInput.value = activeNote.colour
    } else{
        noteContentInput.value = ""
        noteTitleInput.value = ""
        noteColourInput.value = config.defaultNewNoteColour
    }
}

function triggerDeletionModal(element) {
    deletionModal.showModal()
    deletionModalTitle.textContent = notes[element.parentElement.id].title
    deletionModalCancelBtn.addEventListener("click", () => {
        deletionModal.close()
    })
    deletionModalConfirmBtn.addEventListener("click", () => {
        deleteNote(element)
        deletionModal.close()
    })
}

function duplicateNote(element) {
    updateActiveNote(element)
    notes[Date.now()] = {
        title: activeNote.title,
        content: activeNote.content,
        colour: activeNote.colour,
        created: new Date().toDateString(),
        modified: new Date().toDateString()
    }

    refreshNotes()
}

function addNote() {
    activeNote = {}
    revealUpdateNoteContainer("Add note", "Add", false)
}

function editNote(element) {
    updateActiveNote(element)
    revealUpdateNoteContainer("Edit note", "Update", true)
}

function deleteNote(element) {
    updateNoteContainer.hidden = true
    delete notes[element.parentElement.id]
    refreshNotes()
}

function updateNote(mode, activeNote) {
    if (mode==="add") {
        const newNoteObject = {
            title: noteTitleInput.value,
            content: noteContentInput.value,
            colour: noteColourInput.value,
            created: new Date().toDateString(),
            modified: new Date().toDateString()
        }
        notes[Date.now()] = newNoteObject
    } else if (mode==="edit") {
        const updatedNoteObject = {
            title: noteTitleInput.value,
            content: noteContentInput.value,
            colour: noteColourInput.value,
            created: activeNote.created,
            modified: new Date().toDateString()
        }
        notes[activeNote.id] = updatedNoteObject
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

document.addEventListener("DOMContentLoaded", () => {
    refreshNotes()
})

dismissUpdatedNoteBtn.addEventListener("click", () => {
    refreshNotes()
    updateNoteContainer.hidden = true
})