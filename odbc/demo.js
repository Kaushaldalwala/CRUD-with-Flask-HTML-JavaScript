// let loadBtn = document.getElementById("loadBtn");
// loadBtn.addEventListener("click",()=>{
//     // window.location.href = "/data";
//     alert("Data Loaded Successfully");
// });

// let Add = document.getElementById("Add");
// Add.addEventListener("click",()=>{
//     // window.location.href = "/add";
//     alert("Add Page Loaded Successfully");
// });

// let Delete = document.getElementById("Delete");
// Delete.addEventListener("click",()=>{
//     // window.location.href = "/delete";
//     alert("Delete Page Loaded Successfully");
// });

// let Update = document.getElementById("Update");
// Update.addEventListener("click",()=>{
//     // window.location.href = "/update";
//     alert("Update Page Loaded Successfully");
// });


document.getElementById("UpdateForm").addEventListener("submit",function(e){
    e.preventDefault();
    const formData = new FormData(this);
    fetch("http://127.0.0.1:5000/add",{
        method:"POST",
        body:formData
    }).then(()=>{
        this.reset();
        loadTable();
    })
    alert("Data Added Successfully");
    window.location.href = "/index.html";
});