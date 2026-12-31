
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
const metadataModalDateM = document.getElementById("metadata-container-date-modified")
const metadataModalJSON = document.getElementById("json-for-note")
const metadataModalDismissBtn = document.getElementById("dismiss-metadata")

let notes = JSON.parse(localStorage.getItem("notes")) || {}
let editingNote = {}

const config = {
    defaultNewNoteColour: localStorage.getItem("default-note-colour"),
    theme: localStorage.getItem("theme")
}

if (!config.defaultNewNoteColour) {
    localStorage.setItem("default-note-colour", "blue")
    config.defaultNewNoteColour = "blue"
}
if (!config.theme || !["light", "dark"].includes(config.theme)) {
    localStorage.setItem("theme", "dark")
    config.theme = "dark"
}

const colours = {
    "red": {
        "dark": "#c92a2a",
        "light": "#ffc9c9",
    },
    "orange": {
        "dark": "#d9480f",
        "light": "#ffd8a8",
    },
    "yellow": {
        "dark": "#e67700",
        "light": "#ffec99"
    },
    "green": {
        "dark": "#2b8a3e",
        "light": "#b2f2bb",
    },
    "teal": {
        "dark": "#087f5b",
        "light": "#96f2d7",
    },
    "cyan": {
        "dark": "#0b7285",
        "light": "#99e9f2",
    },
    "blue": {
        "dark": "#1864ab",
        "light": "#a5d8ff",
    },
    "violet": {
        "dark": "#5f3dc4",
        "light": "#d0bfff",
    },
    "grape": {
        "dark": "#862e9c",
        "light": "#eebefa",
    },
    "pink": {
        "dark": "#a61e4d",
        "light": "#fcc2d7"
    },
    "gray": {
        "dark": "#212529",
        "light": "#e9ecef"
    }
};

function refreshNotes() {
    editingNote = {}
    notesContainer.innerHTML = ""
    for (const [id, object] of Object.entries(notes).reverse()) {
        const noteDiv = document.createElement("div")
        noteDiv.classList.add("displayed-note")
        noteDiv.id = id
        noteDiv.style.backgroundColor = `${colours[object.colour][config.theme]}`
        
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

        const noteMetadataBtn = document.createElement("button")
        noteMetadataBtn.classList.add("button")
        noteMetadataBtn.addEventListener("click", () => {
            viewNoteMetadata(noteMetadataBtn)
        })
        noteMetadataBtn.textContent = "Metadata"
        noteDiv.appendChild(noteMetadataBtn)
        
        notesContainer.appendChild(noteDiv)
    }
    localStorage.setItem("notes", JSON.stringify(notes))
}

function updateEditingNote(element) {
    editingNote = {
        id: element.parentElement.id,
        title: notes[element.parentElement.id].title,
        content: notes[element.parentElement.id].content,
        colour: notes[element.parentElement.id].colour,
        created: notes[element.parentElement.id].created,
        modified: notes[element.parentElement.id].modified
    }
}

function revealUpdateNoteContainer(heading, buttonLabel, useEditingNote=false) {
    updateNoteContainer.hidden = false
    updateNoteContainerHeader.textContent = heading
    submitUpdatedNoteBtn.textContent = buttonLabel

    if (useEditingNote) {
        noteContentInput.value = editingNote.content
        noteTitleInput.value = editingNote.title
        noteColourInput.value = editingNote.colour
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

function viewNoteMetadata(element) {
    metadataModal.showModal()
    metadataModalTitle.textContent = notes[element.parentElement.id].title
    metadataModalDateC.textContent = notes[element.parentElement.id].created
    metadataModalDateM.textContent = notes[element.parentElement.id].modified
    metadataModalJSON.textContent = JSON.stringify(notes[element.parentElement.id], null, " ")
}

function duplicateNote(element) {
    notes[Date.now()] = {
        title: notes[element.parentElement.id].title,
        content: notes[element.parentElement.id].content,
        colour: notes[element.parentElement.id].colour,
        created: new Date().toISOString(),
        modified: new Date().toISOString()
    }

    refreshNotes()
}

function addNote() {
    editingNote = {}
    revealUpdateNoteContainer("Add note", "Add", false)
}

function editNote(element) {
    updateEditingNote(element)
    revealUpdateNoteContainer("Edit note", "Update", true)
}

function deleteNote(element) {
    updateNoteContainer.hidden = true
    delete notes[element.parentElement.id]
    refreshNotes()
}

function updateNote(mode, editingNote) {
    if (mode==="add") {
        const newNoteObject = {
            title: noteTitleInput.value,
            content: noteContentInput.value,
            colour: noteColourInput.value,
            created: new Date().toISOString(),
            modified: new Date().toISOString()
        }
        notes[Date.now()] = newNoteObject
    } else if (mode==="edit") {
        const updatedNoteObject = {
            title: noteTitleInput.value,
            content: noteContentInput.value,
            colour: noteColourInput.value,
            created: editingNote.created,
            modified: new Date().toISOString()
        }
        notes[editingNote.id] = updatedNoteObject
    }
    refreshNotes()
    updateNoteContainer.hidden = true
}

addNotesBtn.addEventListener("click", addNote)

submitUpdatedNoteBtn.addEventListener("click", () => {
    if (Object.keys(editingNote).length === 0) {
        updateNote("add")
    } else {
        updateNote("edit", editingNote)
    }
    
})

document.addEventListener("DOMContentLoaded", () => {
    refreshNotes()
})

dismissUpdatedNoteBtn.addEventListener("click", () => {
    refreshNotes()
    updateNoteContainer.hidden = true
})



metadataModalDismissBtn.addEventListener("click", () => {
    metadataModal.close()
})