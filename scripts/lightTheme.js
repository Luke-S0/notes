const theme = localStorage.getItem("theme")

if (!theme || !["light", "dark"].includes(theme)) {
    localStorage.setItem("theme", "dark")
    config.defaultNewNoteColour = "dark"
}

if (theme === "light") {
    document.body.style.backgroundColor = "#eee"
    document.body.style.color = "#222"
}