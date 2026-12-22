function handleFormSubmit(event) {
    event.preventDefault();
    const username = event.target.username.value;
    const email = event.target.email.value;
    const phone = event.target.phone.value;
    const userObj = {
        username,
        email,
        phone,
    };
    localStorage.setItem(email, JSON.stringify(userObj));
    displayUserOnScreen(userObj);
}
function displayUserOnScreen(userObj) {
    const ul = document.querySelector("ul");
    const li = document.createElement("li");
    li.textContent = '${userObj.username} - ${userObj.email} - ${userObj.phone}';
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete"
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function () {
        localStorage.removeItem(userObj.email);
        ul.removeChild(li);
    });
    li.appendChild(deleteBtn);
    ul.appendChild(li);
}
module.exports = handleFormSubmit;
