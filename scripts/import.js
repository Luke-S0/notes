const importJSONEntryField = document.getElementById("json-import-entry")
const importJSONBtn = document.getElementById("import-json")
const importConfirmModal = document.getElementById("confirm-import")
const importConfirmModalConfirmationField = document.getElementById("import-confirmation-field")
const importConfirmModalAbortBtn = document.getElementById("import-abort")
const importConfirmModalContinueBtn = document.getElementById("import-btn")
const importConfirmModalError = document.getElementById("import-error")

let json = ""
function setJSONVariableToImportedJSON() {
    json = importJSONEntryField.value
}

importConfirmModalAbortBtn.addEventListener("click", () => {
    importConfirmModal.close()
})

importConfirmModalContinueBtn.addEventListener("click", () => {
    if (importConfirmModalConfirmationField.value==="import") {
        try {
            testJSON = JSON.parse(json)
            localStorage.setItem("notes", json)
            importConfirmModal.close()
        } catch (err) {
            importConfirmModalError.hidden = false
            importConfirmModalError.textContent = `Import failed. The JSON is likely corrupted. ${err}`
        }
    } else {
        importConfirmModalError.hidden = false
        importConfirmModalError.textContent = "Import failed. Incorrect string inputted into above field."
    }
})

importJSONBtn.addEventListener("click", () => {
    setJSONVariableToImportedJSON();
    const lengthOfCurrentConfig = Object.entries(JSON.parse(localStorage.getItem("notes"))).length
    if (lengthOfCurrentConfig > 0) {
        importConfirmModal.showModal()
    }
})
