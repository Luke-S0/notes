const triggerDeleteModalBtn = document.getElementById("delete-notes")
const deletionModal = document.getElementById("confirm-all-notes-deletion")
const deletionModalConfirmBtn = document.getElementById("confirm-delete")
const deletionModalCancelBtn = document.getElementById("cancel-delete")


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