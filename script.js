
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const selectedEvent = document.getElementById("event").value;

    document.getElementById("message").innerText =
        "Registration Successful! Welcome " + name;

    console.log({
        name: name,
        email: email,
        phone: phone,
        event: selectedEvent
    });

    form.reset();

});
