const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginMessage = document.getElementById("loginMessage");
const toggleLoginPassword = document.getElementById("toggleLoginPassword");
const loginPassword = document.getElementById("loginPassword");

toggleLoginPassword.addEventListener("click", () => {
    if (loginPassword.type === "password") {
        loginPassword.type = "text";
        toggleLoginPassword.textContent = "Hide";
    } else {
        loginPassword.type = "password";
        toggleLoginPassword.textContent = "Show";
    }
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find((user) => {
        return (
            user.email === loginEmail.value.trim() &&
            user.password === loginPassword.value
        );
    });

    if (foundUser) {
        localStorage.setItem("loggedInUser",JSON.stringify(foundUser));
        
        window.location.href = "success.html";
    } else {
        loginMessage.textContent = "Invalid email or password";
        loginMessage.style.color = "red";
    }
});