const form = document.getElementById("registerForm");

const Name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

document.getElementById("togglePassword").addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }
});


document.getElementById("toggleConfirmPassword").addEventListener("click", () => {
    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
        toggleConfirmPassword.textContent = "Hide";
    } else {
        confirmPassword.type = "password";
        toggleConfirmPassword.textContent = "Show";
    }
});

const users = [];
form.addEventListener("submit", function (e) {


    e.preventDefault();


    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmPasswordError").textContent = "";

    let isValid = true;


    if (Name.value.trim() === "") {

        document.getElementById("nameError").textContent =
            "Name is required";

        isValid = false;
    }


    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email.value.trim() === "") {

        document.getElementById("emailError").textContent =
            "Email is required";

        isValid = false;

    } else if (!emailPattern.test(email.value)) {

        document.getElementById("emailError").textContent =
            "Enter a valid email";

        isValid = false;
    }


    if (password.value.length < 8) {

        document.getElementById("passwordError").textContent =
            "Password must be at least 8 characters";

        isValid = false;
    }


    if (password.value !== confirmPassword.value) {

        document.getElementById("confirmPasswordError").textContent =
            "Passwords do not match";

        isValid = false;
    }


    if (isValid) {
        const userData = {
            Name: Name.value,
            email: email.value,
            password: password.value,
            confirmPassword: confirmPassword.value
        };
        const users = JSON.parse(localStorage.getItem("users")) || [];

        users.push(userData);
        localStorage.setItem("users", JSON.stringify(users));

        window.location.href = "login.html";

        form.reset();
    }

});