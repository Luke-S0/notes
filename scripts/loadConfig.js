const config = {
    defaultNewNoteColour: localStorage.getItem("default-note-colour"),
}

if (!config.defaultNewNoteColour) {
    localStorage.setItem("default-note-colour", "blue")
    config.defaultNewNoteColour = "blue"
}
