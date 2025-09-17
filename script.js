// -----------------------------
// Part 1: Event Handling
// -----------------------------
document.getElementById("welcomeBtn").addEventListener("click", function () {
  document.getElementById("welcomeMessage").style.display = "block";
});

// -----------------------------
// Part 2: Interactive Features
// -----------------------------

// Light/Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Collapsible FAQ Section
const questions = document.querySelectorAll(".question");
questions.forEach((q) => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

// -----------------------------
// Part 3: Form Validation
// -----------------------------
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop form from submitting

  // Get field values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const successMessage = document.getElementById("successMessage");

  // Reset errors
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  successMessage.textContent = "";

  let valid = true;

  // Name validation
  if (name === "") {
    nameError.textContent = "Name is required.";
    valid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailError.textContent = "Invalid email address.";
    valid = false;
  }

  // Password validation
  if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  // Final success
  if (valid) {
    successMessage.textContent = "🎉 Form submitted successfully!";
    successMessage.style.color = "green";
  }
});
