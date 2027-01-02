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

document.addEventListener("DOMContentLoaded", () => {
    if (config.theme === "light") {
        document.body.classList.add("light-theme")
    }
    else if (config.theme === "hclight") {
        document.body.classList.add("hc-light-theme")
    } 
    else {
        document.body.classList.add("dark-theme")
    }
})
