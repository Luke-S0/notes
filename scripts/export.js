const exportResult = document.getElementById("json-export-result")

exportResult.textContent = JSON.stringify(localStorage.getItem("notes"), null, " ")