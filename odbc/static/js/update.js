// document.getElementById("UpdateForm").addEventListener("submit", function(e){
//     e.preventDefault();
//     const formData = new FormData(this);

//     fetch("http://127.0.0.1:5000/update", {   // your update route
//         method: "POST",
//         body: formData
//     })
//     .then(response => response.json())
//     .then(data => {
//         if(data.status === "success") {
//             alert("Data Updated Successfully");
//             this.reset();
//             if(typeof loadTable === "function") loadTable(); // refresh table
//         } else {
//             alert("Failed to update data: " + data.message);
//         }
//     })
//     .catch(error => {
//         console.error("Error:", error);
//         alert("Error updating data");
//     });
// });
// Example for add.js
document.getElementById("UpdateForm")?.addEventListener("submit", function(e) {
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