function checkAge() {


    const age = document.getElementById("age").value;


    if (age >= 18) {


        window.location.href = "register.html";

    } else {

         window.location.href = "error.html";
    }

}