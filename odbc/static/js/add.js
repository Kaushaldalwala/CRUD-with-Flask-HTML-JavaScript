// // Make sure loadTable.js is loaded before this file in your HTML
// document.getElementById("UpdateForm").addEventListener("submit", function(e){
//     e.preventDefault();
//     const formData = new FormData(this);

//     fetch("http://127.0.0.1:5000/add", {
//         method: "POST",
//         body: formData
//     })
//     .then(response => response.json())
//     .then(data => {
//         if(data.status === "success") {
//             alert("Data Added Successfully");
//             this.reset();
//             if(typeof loadTable === "function") loadTable(); // refresh table
//         } else {
//             alert("Failed to add data: " + data.message);
//         }
//     })
//     .catch(error => {
//         console.error("Error:", error);
//         alert("Error adding data");
//     });
// });
// Example for add.js
document.getElementById("addForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    fetch("/add", {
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