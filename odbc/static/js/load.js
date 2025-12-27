async function loadTable() {
    try {
        const response = await fetch("/load");
        const data = await response.json();
        
        const tableBody = document.querySelector("#dataTable tbody");
        if (!tableBody) return; // Exit if table doesn't exist on this page

        tableBody.innerHTML = ""; // Clear existing rows
        let idx = 0;
        data.forEach(row => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${++idx}</td>
                <td>${row.id}</td>
                <td>${row.name}</td>
            `;
            tableBody.appendChild(tr);
        });
    } catch (error) {
        console.error("Error loading table:", error);
    }
}
window.addEventListener("DOMContentLoaded", loadTable);