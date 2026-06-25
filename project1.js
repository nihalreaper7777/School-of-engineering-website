
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const department = document.getElementById("department-select").value;

    const message = document.getElementById("message").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phonePattern =
        /^[0-9]{10}$/;

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email.");

        return;

    }

    if (!phonePattern.test(phone)) {

        alert("Phone number should contain exactly 10 digits.");

        return;

    }

    if (department === "") {

        alert("Please select a department.");

        return;

    }

    if (message === "") {

        alert("Please enter your query.");

        return;

    }

    alert("Query submitted successfully!");

    form.reset();

});

