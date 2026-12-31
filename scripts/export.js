const exportResult = document.getElementById("json-export-result")

exportResult.textContent = JSON.stringify(JSON.parse(localStorage.getItem("notes")), null, " ")