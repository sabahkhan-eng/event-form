// PAGE 1 - SIGN UP

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const user = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            university: document.getElementById("university").value
        };

        localStorage.setItem("eventUser", JSON.stringify(user));

        window.location.href = "registration.html";

    });

}


// PAGE 2 - REGISTRATION

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const details = {
            participation: document.getElementById("participation").value,
            ticket: document.getElementById("ticketType").value,
            session: document.getElementById("session").value,
            requirements: document.getElementById("requirements").value
        };

        localStorage.setItem("eventDetails", JSON.stringify(details));

        window.location.href = "ticket.html";

    });

}


// PAGE 3 - GENERATE TICKET

const ticketName = document.getElementById("ticketName");

if (ticketName) {

    const user = JSON.parse(localStorage.getItem("eventUser"));
    const details = JSON.parse(localStorage.getItem("eventDetails"));

    if (!user || !details) {

        window.location.href = "index.html";

    } else {

        document.getElementById("ticketName").textContent = user.name;

        document.getElementById("displayTicket").textContent = details.ticket;

        document.getElementById("displayParticipation").textContent = details.participation;

        document.getElementById("displaySession").textContent = details.session;

        let id = localStorage.getItem("registrationId");

        if (!id) {
            id = "TN2027-" + Math.floor(1000 + Math.random() * 9000);
            localStorage.setItem("registrationId", id);
        }

        document.getElementById("registrationId").textContent = id;

    }

}