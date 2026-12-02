
// Turns dark mode on and off
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

}

// Displays a message after a form is submitted
function showConfirmation(event, messageId) {

    // Stops the page from refreshing
    event.preventDefault();

    // Finds the confirmation paragraph
    document.getElementById(messageId).textContent =
        "Thank you! Your form was submitted successfully.";

    // Clears the form
    event.target.reset();

}
