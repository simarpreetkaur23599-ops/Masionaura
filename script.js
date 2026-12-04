/* LOGIN */

function login() {

    let name =
    document.getElementById("username").value;

    let email =
    document.getElementById("email").value;


    if (name === "" || email === "") {

        alert("Please enter your details");

    }

    else {

        document.getElementById("loginPage")
        .style.display = "none";

        document.getElementById("website")
        .style.display = "block";

    }

}


/* DESIGN DETAILS */

function showDetails(title, description) {

    alert(
        title +
        "\n\n" +
        description
    );

}


/* WALL COLOR */

function selectColor(color) {

    document.getElementById("selectedColor")
    .innerText =
    "You selected: " + color +
    " — a beautiful choice for your walls!";

}


/* BUDGET */

function checkBudget() {

    let budget =
    document.getElementById("budgetChoice").value;


    if (budget === "") {

        alert("Please select your budget");

    }

    else {

        document.getElementById("budgetMessage")
        .innerText =
        "Your selected budget: " + budget;

    }

}


/* BOOKING */

function bookService(event) {

    event.preventDefault();

    let name =
    document.getElementById("customerName").value;


    document.getElementById("bookingMessage")
    .innerText =
    "Thank you " +
    name +
    "! Your request has been submitted.";

}