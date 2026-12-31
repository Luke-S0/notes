const triggerDeleteModalBtn = document.getElementById("delete-notes")
const deletionModal = document.getElementById("confirm-all-notes-deletion")
const deletionModalConfirmBtn = document.getElementById("confirm-delete")
const deletionModalCancelBtn = document.getElementById("cancel-delete")
const defaultColourSelect = document.getElementById("default-new-notes-colour")
const sortCheckbox = document.getElementById("note-sort-order")

const currentConfig = {
    defaultNewNoteColour: localStorage.getItem("default-note-colour"),
    sortNotesOldestToNewest: localStorage.getItem("sort-notes-oldest-to-newest")
}

if (!currentConfig.defaultNewNoteColour) {
    localStorage.setItem("default-note-colour", "blue")
    currentConfig.defaultNewNoteColour = "blue"
}
if (!currentConfig.sortNotesOldestToNewest) {
    localStorage.setItem("sort-notes-oldest-to-newest", false)
    currentConfig.sortNotesOldestToNewest = false
}

function clearLocalStorage() {
    deletionModal.showModal()
    deletionModalConfirmBtn.addEventListener("click", () => {
        localStorage.removeItem("notes")
        alert("Local storage has been cleared.")
        deletionModal.close()
    })
    deletionModalCancelBtn.addEventListener("click", () => {
        deletionModal.close()
    })
}

triggerDeleteModalBtn.addEventListener("click", clearLocalStorage)

defaultColourSelect.addEventListener("change", () => {
    localStorage.setItem("default-note-colour", defaultColourSelect.value)
})

defaultColourSelect.value = currentConfig.defaultNewNoteColour

sortCheckbox.addEventListener("change", () => {
    localStorage.setItem("sort-notes-oldest-to-newest", sortCheckbox.checked)
})

sortCheckbox.checked = currentConfig.sortNotesOldestToNewest