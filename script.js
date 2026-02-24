const form = document.getElementById("userForm");
const errorMsg = document.getElementById("errorMsg");
const tableBody = document.getElementById("tableBody");

form.addEventListener("submit", function(e){
    e.preventDefault(); // prevent refresh

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const age = document.getElementById("age").value.trim();
    const gender = document.getElementById("gender").value;

    // validation
    if(!firstName || !lastName || !age || !gender){
        errorMsg.textContent = "All fields are required!";
        return;
    }

    if(age <= 0){
        errorMsg.textContent = "Age must be greater than 0!";
        return;
    }

    errorMsg.textContent = "";

    // create row
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${firstName}</td>
        <td>${lastName}</td>
        <td>${age}</td>
        <td>${gender}</td>
    `;

    tableBody.appendChild(row);

    // clear form
    form.reset();
});