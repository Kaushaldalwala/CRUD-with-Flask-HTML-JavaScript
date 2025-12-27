// let loadBtn = document.getElementById("loadBtn");
// loadBtn.addEventListener("click",()=>{
//     window.location.href = "/templates/load";
// });

// let Add = document.getElementById("Add");
// Add.addEventListener("click",()=>{
//     window.location.href = "/templates/add";
// });

// let Delete = document.getElementById("Delete");
// Delete.addEventListener("click",()=>{
//     window.location.href = "/templates/delete";
// });

// let Update = document.getElementById("Update");
// Update.addEventListener("click",()=>{
//     window.location.href = "/templates/update";
    
// });
document.getElementById("loadBtn").onclick = () => window.location.href = "/load_page";
document.getElementById("Add").onclick = () => window.location.href = "/add_page";
document.getElementById("Update").onclick = () => window.location.href = "/update_page";
document.getElementById("Delete").onclick = () => window.location.href = "/delete_page";