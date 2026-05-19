const savedUser = JSON.parse(
  localStorage.getItem("loggedInUser")
);

const greetingDiv = document.getElementById("greeting");

if (savedUser) {

  greetingDiv.textContent =
    `Welcome back, ${savedUser.Name} 👋`;

}