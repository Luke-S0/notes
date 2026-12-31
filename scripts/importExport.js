function exportNotes() {
    return JSON.stringify(localStorage.getItem("notes"))
}