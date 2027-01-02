const addNotesBtn = document.getElementById("add-note")
const updateNoteContainer = document.getElementById("add-edit-note-container")
const templateContentInput = document.getElementById("content")
const templateTitleInput = document.getElementById("title")
const templateColourInput = document.getElementById("colour")
const templateNameInput = document.getElementById("template-name")
const submitUpdatedNoteBtn = document.getElementById("submit-note")
const submitNoteError = document.getElementById("submit-note-error")
const dismissUpdatedNoteBtn = document.getElementById("dismiss-update-container")
const templatesContainer = document.getElementById("notes-container")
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
    templatesContainer.hidden = true;
})

let templates = JSON.parse(localStorage.getItem("templates")) || {}

// temporary variables
let templateDeleteId = 0;
let editingNote = {}

function createNoteContainer(id) {
    const templateDiv = document.createElement("div")
    templateDiv.classList.add("displayed-note")
    templateDiv.classList.add(templates[id].colour)
    templateDiv.id = id
    
    const templateH2 = document.createElement("h2")
    templateH2.textContent = templates[id].title
    templateDiv.appendChild(templateH2)

    const templateP = document.createElement("p")
    templateP.style.whiteSpace = "pre-line"
    templateP.textContent = templates[id].content
    templateDiv.appendChild(templateP)
    
    const templateEditBtn = document.createElement("button")
    templateEditBtn.classList.add("button")
    templateEditBtn.addEventListener("click", () => {
        editNote(templateEditBtn)
    })
    templateEditBtn.textContent = "Edit"
    templateDiv.appendChild(templateEditBtn)

    const templateDeleteBtn = document.createElement("button")
    templateDeleteBtn.classList.add("button")
    templateDeleteBtn.addEventListener("click", () => {
        callNoteDeletionModal(templateDeleteBtn)
    })
    templateDeleteBtn.textContent = "Delete"
    templateDiv.appendChild(templateDeleteBtn)
    
    templatesContainer.appendChild(templateDiv)
}

function refreshNotes() {
    editingNote = {}
    templatesContainer.innerHTML = ""
    for (const id of Object.keys(templates)) {
        createNoteContainer(id)
    }
    localStorage.setItem("templates", JSON.stringify(templates))
}

function addNote() {
    editingNote = {}
    revealUpdateNoteContainer("Create a new template", "Add")
}

function editNote(element) {
    editingNote = {
        id: element.parentElement.id,
        title: templates[element.parentElement.id].title,
        content: templates[element.parentElement.id].content,
        colour: templates[element.parentElement.id].colour,
    }

    revealUpdateNoteContainer(`Edit "${editingNote.title}"`, "Update", true)
}

function callNoteDeletionModal(element) {
    templateDeleteId = Number(element.parentElement.id)
    deletionModal.showModal()
    deletionModalTitle.textContent = templates[templateDeleteId].title
}

function deleteNote() {
    hideUpdateNoteContainer()
    delete templates[templateDeleteId]
    refreshNotes()
    templateDeleteId = 0
}

function revealUpdateNoteContainer(heading, buttonLabel, useEditingNote=false, id) {
    updateNoteContainer.hidden = false
    templatesContainer.inert = true
    templatesContainer.style.opacity = 0.3
    addNotesBtn.hidden = true
    dismissUpdatedNoteBtn.hidden = false
    updateNoteContainerHeader.textContent = heading
    submitUpdatedNoteBtn.textContent = buttonLabel
    submitNoteError.hidden = true

   if (useEditingNote) {
        templateContentInput.value = editingNote.content
        templateTitleInput.value = editingNote.title
        templateColourInput.value = editingNote.colour
    } else{
        templateContentInput.value = ""
        templateTitleInput.value = ""
        templateColourInput.value = config.defaultNewNoteColour
    }
}

function hideUpdateNoteContainer() {
    updateNoteContainer.hidden = true
    templatesContainer.inert = false
    templatesContainer.style.opacity = 1
    addNotesBtn.hidden = false
    dismissUpdatedNoteBtn.hidden = true
}

function checkUpdateNoteFields() {
    if (templateNameInput.value === "") {
        submitNoteError.hidden = false
        submitNoteError.textContent = "Name cannot be empty."
        return false
    }
    if (templateTitleInput.value === "") {
        submitNoteError.hidden = false
        submitNoteError.textContent = "Title cannot be empty"
        return false
    }

    return true
}

function updateNote(mode) {
    const updatedNoteObject = {
        uiName: templateNameInput.value,
        title: templateTitleInput.value,
        content: templateContentInput.value,
        colour: templateColourInput.value,
    }

    if (mode==="add") {
        const templateId = Date.now()
        templates[templateId] = updatedNoteObject
    } else if (mode==="edit") {
        templates[editingNote.id] = updatedNoteObject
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
    deleteNote()
    deletionModal.close()
})