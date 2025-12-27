// // Load table function
// async function loadTable() {
//     try {
//         const response = await fetch("http://127.0.0.1:5000/");
//         const data = await response.json();

//         const tableHead = document.querySelector("#dataTable thead");
//         const tableBody = document.querySelector("#dataTable tbody");

//         tableHead.innerHTML = "";
//         tableBody.innerHTML = "";

//         if (!data || data.length === 0) return;

//         // Headers
//         const headers = Object.keys(data[0]);
//         const headerRow = document.createElement("tr");
//         headers.forEach(h => {
//             const th = document.createElement("th");
//             th.textContent = h;
//             headerRow.appendChild(th);
//         });

//         // Add extra "Delete" column
//         const thDelete = document.createElement("th");
//         thDelete.textContent = "Delete";
//         headerRow.appendChild(thDelete);
//         tableHead.appendChild(headerRow);

//         // Rows
//         data.forEach(row => {
//             const tr = document.createElement("tr");
//             headers.forEach(h => {
//                 const td = document.createElement("td");
//                 td.textContent = row[h];
//                 tr.appendChild(td);
//             });

//             // Delete column
//             const tdDelete = document.createElement("td");
//             tdDelete.textContent = "❌";
//             tdDelete.classList.add("delete");
//             tdDelete.addEventListener("click", () => deleteRecord(row.id));
//             tr.appendChild(tdDelete);

//             tableBody.appendChild(tr);
//         });

//     } catch (error) {
//         console.error("Error loading table:", error);
//     }
// }

// // Delete record function
// async function deleteRecord(id) {
//     if (!confirm(`Are you sure you want to delete record ${id}?`)) return;

//     try {
//         const response = await fetch(`http://127.0.0.1:5000/delete/${id}`, {
//             method: "DELETE"
//         });
//         const data = await response.json();
//         if (data.status === "success") {
//             alert(data.message);
//             loadTable(); // refresh table
//         } else {
//             alert("Failed to delete: " + data.message);
//         }
//     } catch (error) {
//         console.error("Error deleting record:", error);
//         alert("Error deleting record");
//     }
// }

// // Load table on page load
// window.addEventListener("DOMContentLoaded", loadTable);
document.getElementById("DelForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    fetch("/delete", {
        method: "POST",
        body: new FormData(this)
    })
    .then(res => res.json())
    .then(data => {
        if(data.status === "success") {
            alert("Success!");
            window.location.href = "/"; // Go back to home
        }
    });
});