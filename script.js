
// Check if dark mode was previously enabled
// This runs whenever a new page is opened.
window.onload = function() {

    if (localStorage.getItem("darkMode") === "enabled") {

        document.body.classList.add("dark-mode");

    }

};


// Turns dark mode on and off
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    // Save the user's dark mode preference
    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("darkMode", "enabled");

    } else {

        localStorage.setItem("darkMode", "disabled");

    }

}


// Displays a confirmation after a form is submitted
function showConfirmation(event, messageId) {

    // Stops the page from refreshing
    event.preventDefault();

    // Displays the confirmation message
    document.getElementById(messageId).textContent =
        "Thank you! Your form was submitted successfully.";

    // Clears the form
    event.target.reset();

}