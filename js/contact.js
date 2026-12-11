// Contact form validation
const contactForm = document.getElementById("contact-form");

// Display validation error
function showError(fieldId, message) {
    document.getElementById(fieldId + "-error").textContent = message;
    document.getElementById(fieldId).classList.add("invalid");
    document.getElementById(fieldId).setAttribute("aria-invalid", "true");
}

// Clear validation error
function clearError(fieldId) {
    document.getElementById(fieldId + "-error").textContent = "";
    document.getElementById(fieldId).classList.remove("invalid");
    document.getElementById(fieldId).removeAttribute("aria-invalid");
}

// Handle form submission
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear previous errors
    clearError("name");
    clearError("email");
    clearError("subject");
    clearError("message");

    let isValid = true;

    // Validate name
    if (name === "") {
        showError("name", "Please enter your name.");
        isValid = false;
    }

    // Validate email
    if (email === "") {
        showError("email", "Please enter your email address.");
        isValid = false;
    } else if (!document.getElementById("email").validity.valid) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    }

    // Validate subject
    if (subject === "") {
        showError("subject", "Please enter a subject.");
        isValid = false;
    }

    // Validate message
    if (message === "") {
        showError("message", "Please enter a message.");
        isValid = false;
    }

    // Check validation result
    if (isValid) {
        console.log("All fields are valid.");
    }
});