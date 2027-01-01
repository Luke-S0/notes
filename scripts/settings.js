const triggerDeleteModalBtn = document.getElementById("delete-notes")
const deletionModal = document.getElementById("confirm-all-notes-deletion")
const deletionModalConfirmBtn = document.getElementById("confirm-delete")
const deletionModalCancelBtn = document.getElementById("cancel-delete")
const defaultColourSelect = document.getElementById("default-new-notes-colour")
const themeDropdown = document.getElementById("theme-dropdown")

function clearLocalStorage() {
    deletionModal.showModal()
    deletionModalConfirmBtn.addEventListener("click", () => {
        localStorage.removeItem("notes")
        localStorage.removeItem("order")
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

themeDropdown.addEventListener("change", () => {
    localStorage.setItem("theme", themeDropdown.value)
    location.reload()
})

defaultColourSelect.value = config.defaultNewNoteColour
themeDropdown.value = config.theme

