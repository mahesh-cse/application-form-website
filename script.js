
function selectEvent(eventName) {
    document.getElementById("event").value = eventName;

    document.getElementById("registrationForm")
        .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("registrationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let usn = document.getElementById("usn").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let selectedEvent = document.getElementById("event").value;

    let registrationID = "EVT" + Date.now();

    document.getElementById("result").innerHTML =
        "<h3>Registration Successful!</h3>" +
        "<p>Welcome, " + escapeHTML(name) + "</p>" +
        "<p>Event: " + escapeHTML(selectedEvent) + "</p>" +
        "<p>Registration ID: " + registrationID + "</p>";

    this.reset();
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}