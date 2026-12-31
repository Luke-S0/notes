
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

let notes = JSON.parse(localStorage.getItem("notes")) || {}
let activeNote = {}

function refreshNotes() {
    activeNote = {}
    notesContainer.innerHTML = ""
    for (const [id, object] of Object.entries(notes)) {
        notesContainer.innerHTML += `<div id="${id}" class="displayed-note" style="background-color: ${object.colour}">
            <h2>${object.title}</h2>
            <p style="white-space: pre-line">${object.content}</p>
            <button class="button" onclick="editNote(this)">Edit</button>
            <button class="button" onclick="triggerDeletionModal(this)">Delete</button>
        </div>`
    }
    localStorage.setItem("notes", JSON.stringify(notes))
}

function updateActiveNote(element) {
    activeNote = {
        id: element.parentElement.id,
        title: notes[element.parentElement.id].title,
        content: notes[element.parentElement.id].content,
        colour: notes[element.parentElement.id].colour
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
        noteColourInput.value = ""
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
            colour: noteColourInput.value
        }
        notes[Date.now()] = newNoteObject
    } else if (mode==="edit") {
        const updatedNoteObject = {
            title: noteTitleInput.value,
            content: noteContentInput.value,
            colour: noteColourInput.value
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