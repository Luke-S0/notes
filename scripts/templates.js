const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const noteContentInput = document.getElementById("content")
const noteTitleInput = document.getElementById("title")
const noteColourInput = document.getElementById("colour")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const submitNoteError = document.getElementById("submit-note-error")
const dismissUpdatedNoteBtn = document.getElementById("dismiss-update-container")
const notesContainer = document.getElementById("notes-container")
const updateNoteContainerHeader = document.getElementById("update-contaniner-heading")
const deletionModal = document.getElementById("confirm-deletion")
const deletionModalTitle = document.getElementById("delete-note-container-note-title")
const deletionModalConfirmBtn = document.getElementById("confirm-delete")
const deletionModalCancelBtn = document.getElementById("cancel-delete")
const uncaughtErrorContainer = document.getElementById("uncaught-error-container")
const uncaughtErrorMsg = document.getElementById("uncaught-error-msg")

window.addEventListener("error", (e) => {
    uncaughtErrorContainer.hidden = false;
    uncaughtErrorMsg.textContent = e.error;
    addNotesBtn.hidden = true;
    notesContainer.hidden = true;
})

let templates = localStorage.getItem("templates") || {}

// temporary variables
let noteDeleteId = 0;
let editingNote = {}

function createNoteContainer(id) {
    const noteDiv = document.createElement("div")
    try {
        noteDiv.classList.add("displayed-note")
        noteDiv.classList.add(notes[id].colour)
        noteDiv.id = id
        
        const noteH2 = document.createElement("h2")
        noteH2.textContent = notes[id].title
        noteDiv.appendChild(noteH2)

        const noteP = document.createElement("p")
        noteP.style.whiteSpace = "pre-line"
        noteP.textContent = notes[id].content
        noteDiv.appendChild(noteP)
    } catch (err) {
        throw new Error(`Attempted to create template container element for template which does not exist. This is likely caused by an invalid note ID in noteOrder. ${err}`)
    }
    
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
        callNoteDeletionModal(noteDeleteBtn)
    })
    noteDeleteBtn.textContent = "Delete"
    noteDiv.appendChild(noteDeleteBtn)

    const noteDuplicateBtn = document.createElement("button")
    noteDuplicateBtn.classList.add("button")
    noteDuplicateBtn.addEventListener("click", () => {
        duplicateNote(noteDuplicateBtn)
    })
    noteDuplicateBtn.textContent = "Copy"
    noteDiv.appendChild(noteDuplicateBtn)
    
    notesContainer.appendChild(noteDiv)
}

function refreshNotes() {
    editingNote = {}
    notesContainer.innerHTML = ""
    for (const id of Object.keys(templates)) {
        createNoteContainer(id)
    }
    localStorage.setItem("templates", JSON.stringify(templates))
}

function duplicateNote(element) {
    const noteId = Date.now()
    notes[noteId] = {
        title: notes[element.parentElement.id].title,
        content: notes[element.parentElement.id].content,
        colour: notes[element.parentElement.id].colour,
        created: new Date().toISOString(),
        modified: new Date().toISOString()
    }

    notesOrder.unshift(noteId)

    refreshNotes()
}

function addNote() {
    editingNote = {}
    revealUpdateNoteContainer("Create a new template", "Add")
}

function editNote(element) {
    editingNote = {
        id: element.parentElement.id,
        title: notes[element.parentElement.id].title,
        content: notes[element.parentElement.id].content,
        colour: notes[element.parentElement.id].colour,
        created: notes[element.parentElement.id].created,
        modified: notes[element.parentElement.id].modified
    }

    revealUpdateNoteContainer(`Edit "${editingNote.title}"`, "Update", true)
}

function callNoteDeletionModal(element) {
    noteDeleteId = Number(element.parentElement.id)
    deletionModal.showModal()
    deletionModalTitle.textContent = notes[noteDeleteId].title
}

function deleteNote() {
    hideUpdateNoteContainer()
    delete notes[noteDeleteId]
    notesOrder.splice(notesOrder.indexOf(noteDeleteId),1)
    refreshNotes()
    noteDeleteId = 0
}

function revealUpdateNoteContainer(heading, buttonLabel, useEditingNote=false, id) {
    updateNoteContainer.hidden = false
    notesContainer.inert = true
    notesContainer.style.opacity = 0.3
    addNotesBtn.hidden = true
    dismissUpdatedNoteBtn.hidden = false
    updateNoteContainerHeader.textContent = heading
    submitUpdatedNoteBtn.textContent = buttonLabel
    submitNoteError.hidden = true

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

function hideUpdateNoteContainer() {
    updateNoteContainer.hidden = true
    notesContainer.inert = false
    notesContainer.style.opacity = 1
    addNotesBtn.hidden = false
    dismissUpdatedNoteBtn.hidden = true
}

function checkUpdateNoteFields() {
    if (noteTitleInput.value === "") {
        submitNoteError.hidden = false
        submitNoteError.textContent = "Title cannot be empty."
        return false
    }
    if (noteContentInput.value === "") {
        submitNoteError.hidden = false
        submitNoteError.textContent = "Content cannot be empty"
        return false
    }

    return true
}

function updateNote(mode) {
    const updatedNoteObject = {
        title: noteTitleInput.value,
        content: noteContentInput.value,
        colour: noteColourInput.value,
        modified: new Date().toISOString()
    }

    if (mode==="add") {
        updatedNoteObject.created = new Date().toISOString()
        const noteId = Date.now()
        notes[noteId] = updatedNoteObject
        notesOrder.unshift(noteId)
    } else if (mode==="edit") {
        updatedNoteObject.created = editingNote.created
        notes[editingNote.id] = updatedNoteObject
    }

    refreshNotes()
    hideUpdateNoteContainer()
}

addNotesBtn.addEventListener("click", addNote)

submitUpdatedNoteBtn.addEventListener("click", () => {
    if (checkUpdateNoteFields()) {
        if (Object.keys(editingNote).length === 0) {
            updateNote("add")
        } else {
            updateNote("edit")
        }
    }
})

document.addEventListener("DOMContentLoaded", () => {
    refreshNotes()
})

dismissUpdatedNoteBtn.addEventListener("click", () => {
    refreshNotes()
    hideUpdateNoteContainer()
})

deletionModalCancelBtn.addEventListener("click", () => {
    deletionModal.close()
})

deletionModalConfirmBtn.addEventListener("click", () => {
    deleteNote(noteDeleteId)
    deletionModal.close()
})