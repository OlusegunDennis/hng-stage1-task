// Handles client-side form validation for Contact Us page
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const subjectField = document.getElementById("subject");
  const messageField = document.getElementById("message");
  const successMessage = document.getElementById("successMessage");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    clearErrors();

    // Validate Full Name
    if (nameField.value.trim() === "") {
      showError("nameError", "Full name is required.");
      isValid = false;
    }

    // Validate Email
    if (emailField.value.trim() === "") {
      showError("emailError", "Email is required.");
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      showError("emailError", "Please enter a valid email address.");
      isValid = false;
    }

    // Validate Subject
    if (subjectField.value.trim() === "") {
      showError("subjectError", "Subject is required.");
      isValid = false;
    }

    // Validate Message
    if (messageField.value.trim().length < 10) {
      showError("messageError", "Message must be at least 10 characters long.");
      isValid = false;
    }

    if (isValid) {
      successMessage.textContent = "Thank you! Your message has been sent successfully.";
      form.reset();
      setTimeout(() => (successMessage.textContent = ""), 5000);
    }
  });

  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
  }

  function clearErrors() {
    const errors = document.querySelectorAll(".error-message");
    errors.forEach((error) => (error.textContent = ""));
  }
});
