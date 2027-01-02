const addNotesBtn = document.getElementById("add-note")
const addNotesModal = document.getElementById("add-note-dialog")
const addNotesTemplatesContainer = document.getElementById("templates-container")
const addBlankNoteBtn = document.getElementById("add-blank-note")
const addNoteCancelBtn = document.getElementById("add-note-cancel")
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
const metadataModal = document.getElementById("note-metadata")
const metadataModalTitle = document.getElementById("metadata-container-note-title")
const metadataModalDateC = document.getElementById("metadata-container-date-created")
const metadataModalDateM = document.getElementById("metadata-container-date-modified")
const metadataModalJSON = document.getElementById("json-for-note")
const metadataModalDismissBtn = document.getElementById("dismiss-metadata")
const uncaughtErrorContainer = document.getElementById("uncaught-error-container")
const uncaughtErrorMsg = document.getElementById("uncaught-error-msg")
const toggleMode = document.getElementById("toggle-mode")
const moveNoteModal = document.getElementById("move-note-dialog")
const moveNoteUpBtn = document.getElementById("move-note-up")
const moveNoteDownBtn = document.getElementById("move-note-down")
const moveNoteTopBtn = document.getElementById("move-note-top")
const moveNoteBottomBtn = document.getElementById("move-note-bottom")
const moveNoteCancelBtn = document.getElementById("move-note-cancel")
const moveNoteModalTitle = document.getElementById("move-note-container-note-title")

window.addEventListener("error", (e) => {
    uncaughtErrorContainer.hidden = false;
    uncaughtErrorMsg.textContent = e.error;
    addNotesBtn.hidden = true;
    toggleMode.hidden = true;
    notesContainer.hidden = true;
})

// get notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || {}


let notesOrder = JSON.parse(localStorage.getItem("order")) || []
if (notesOrder.length === 0) {
    for (const id of Object.keys(notes)) {
        notesOrder.unshift(Number(id))
    }
}

let viewMode = localStorage.getItem("viewMode")

if (viewMode === "true") viewMode = true
else if (viewMode === "false") viewMode = false
else if (viewMode === null) viewMode = false
else throw new Error("View mode must be 'true' or 'false'.")

let templates = {
    100: {
        uiName: "Capture thought",
        title: "[THOUGHT] ",
        content: "",
        colour: "blue"
    },
    101: {
        uiName: "To-do",
        title: "[TODO] ",
        content: "",
        colour: "orange"
    },
    102: {
        uiName: "Quote",
        title: "[QUOTE] ",
        content: "",
        colour: "violet"
    }
}

// temporary variables
let noteDeleteId = 0;
let noteMoveId = 0;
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
        throw new Error(`Attempted to create note container element for note which does not exist. This is likely caused by an invalid note ID in noteOrder. ${err}`)
    }
    
    if (!viewMode) {
        const noteMoveBtn = document.createElement("button")
        noteMoveBtn.classList.add("button")
        noteMoveBtn.addEventListener("click", () => {
            callMoveNoteModal(noteMoveBtn)
        })
        noteMoveBtn.textContent = "▲▼"
        noteDiv.appendChild(noteMoveBtn)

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

        const noteMetadataBtn = document.createElement("button")
        noteMetadataBtn.classList.add("button")
        noteMetadataBtn.addEventListener("click", () => {
            callNoteMetadataModal(noteMetadataBtn)
        })
        noteMetadataBtn.textContent = "Info"
        noteDiv.appendChild(noteMetadataBtn)
    }
    
    
    notesContainer.appendChild(noteDiv)
}

function refreshNotes() {
    editingNote = {}
    notesContainer.innerHTML = ""
    for (const id of notesOrder) {
        createNoteContainer(id)
    }
    localStorage.setItem("notes", JSON.stringify(notes))
    localStorage.setItem("order", JSON.stringify(notesOrder))
}

function callMoveNoteModal(element) {
    noteMoveId = Number(element.parentElement.id)
    moveNoteModalTitle.textContent = notes[noteMoveId].title
    moveNoteModal.showModal()
}

function callNoteMetadataModal(element) {
    metadataModal.showModal()
    metadataModalTitle.textContent = notes[element.parentElement.id].title
    metadataModalDateC.textContent = notes[element.parentElement.id].created
    metadataModalDateM.textContent = notes[element.parentElement.id].modified
    metadataModalJSON.textContent = JSON.stringify(notes[element.parentElement.id], null, " ")
}

function moveNote(direction) {
    const indexOfNoteId = notesOrder.indexOf(noteMoveId)
    if (direction === "down") {
        if (indexOfNoteId === notesOrder.length-1) {
            console.log("Cannot move note down")
            return
        } else {
            notesOrder[indexOfNoteId+1] = notesOrder.splice(indexOfNoteId, 1, notesOrder[indexOfNoteId+1])[0]
        }
    }
    else if (direction === "up") {
        if (indexOfNoteId === 0) {
            console.log("Cannot move note up")
            return
        } else {
            notesOrder[indexOfNoteId-1] = notesOrder.splice(indexOfNoteId, 1, notesOrder[indexOfNoteId-1])[0]
        }
    }
    else if (direction === "top") {
        notesOrder.splice(indexOfNoteId, 1)
        notesOrder.unshift(noteMoveId)
    }
    else if (direction === "bottom") {
        notesOrder.splice(indexOfNoteId, 1)
        notesOrder.push(noteMoveId)
    }

    refreshNotes()
    noteMoveId = 0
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
    addNotesModal.showModal()
    addNotesTemplatesContainer.innerHTML = ""
    for (const [id, template] of Object.entries(templates)) {
        const templateBtn = document.createElement("button")
        templateBtn.classList.add("button")
        templateBtn.id = id
        templateBtn.textContent = template.uiName

        templateBtn.addEventListener("click", () => {
            revealUpdateNoteContainer("Create a new note", "Add", false, id)
            addNotesModal.close()
        })

        addNotesTemplatesContainer.appendChild(templateBtn)

    }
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

    if (id===undefined) {
        if (useEditingNote) {
            noteContentInput.value = editingNote.content
            noteTitleInput.value = editingNote.title
            noteColourInput.value = editingNote.colour
        } else{
            noteContentInput.value = ""
            noteTitleInput.value = ""
            noteColourInput.value = config.defaultNewNoteColour
        }
    } else {
        noteContentInput.value = templates[id].content
        noteTitleInput.value = templates[id].title
        noteColourInput.value = templates[id].colour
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

addBlankNoteBtn.addEventListener("click", () => {
    revealUpdateNoteContainer("Create a new note", "Add")
})

addNoteCancelBtn.addEventListener("click", () => {
    addNotesModal.close()
})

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
    // if view mode enabled in local storage
    if (viewMode) {
        hideUpdateNoteContainer()
        addNotesBtn.hidden = true
        toggleMode.textContent = "Toggle editing mode"
    } else if (!viewMode) {
        addNotesBtn.hidden = false
        toggleMode.textContent = "Toggle view mode"
    }
    refreshNotes()
})

dismissUpdatedNoteBtn.addEventListener("click", () => {
    refreshNotes()
    hideUpdateNoteContainer()
})

metadataModalDismissBtn.addEventListener("click", () => {
    metadataModal.close()
})

deletionModalCancelBtn.addEventListener("click", () => {
    deletionModal.close()
})

deletionModalConfirmBtn.addEventListener("click", () => {
    deleteNote(noteDeleteId)
    deletionModal.close()
})


toggleMode.addEventListener("click", () => {
    if (!viewMode) {
        viewMode = true
        localStorage.setItem("viewMode", "true")
        hideUpdateNoteContainer()
        addNotesBtn.hidden = true
        toggleMode.textContent = "Toggle editing mode"
        
    }
    else if (viewMode) {
        viewMode = false
        localStorage.setItem("viewMode", "false")
        addNotesBtn.hidden = false
        toggleMode.textContent = "Toggle view mode"
    }
    refreshNotes()
})

moveNoteUpBtn.addEventListener("click", () => {
    moveNote("up");
    moveNoteModal.close()
})

moveNoteDownBtn.addEventListener("click", () => {
    moveNote("down");
    moveNoteModal.close()
})

moveNoteTopBtn.addEventListener("click", () => {
    moveNote("top");
    moveNoteModal.close()
})

moveNoteBottomBtn.addEventListener("click", () => {
    moveNote("bottom");
    moveNoteModal.close()
})

moveNoteCancelBtn.addEventListener("click", () => {
    moveNoteModal.close()
})