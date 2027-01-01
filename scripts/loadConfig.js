const config = {
    defaultNewNoteColour: localStorage.getItem("default-note-colour"),
    theme: localStorage.getItem("theme")
}

if (!config.defaultNewNoteColour) {
    localStorage.setItem("default-note-colour", "blue")
    config.defaultNewNoteColour = "blue"
}

if (!config.theme) {
    localStorage.setItem("theme", "dark")
    config.theme = "dark"
}

if (config.theme === "light") {
    document.body.classList.add("light-theme")
}
else {
    document.body.classList.add("dark-theme")
}