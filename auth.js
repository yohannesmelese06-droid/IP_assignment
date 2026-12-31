// ----- Used by both pages: show or hide a password -----
document.querySelectorAll("#eye, .eye").forEach(function (button) {
  button.addEventListener("click", function () {
    const input = button.parentElement.querySelector("input");
    const hidden = input.type === "password";
    input.type = hidden ? "text" : "password";
    button.querySelector("span").textContent = hidden ? "visibility_off" : "visibility";
    button.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
  });
});

// ----- Login page -----
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  const message = document.getElementById("message");

  function checkField(id, errorId, text) {
    const input = document.getElementById(id);
    const empty = input.value.trim() === "";
    document.getElementById(errorId).textContent = empty ? text : "";
    input.parentElement.classList.toggle("invalid", empty);
    return !empty;
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const userOk = checkField("user", "userError", "Please enter your email or ID.");
    const passwordOk = checkField("password", "passwordError", "Please enter your password.");
    message.textContent = userOk && passwordOk
      ? "Demo only: login will work once the backend is added."
      : "";
  });

  document.querySelectorAll(".unavailable").forEach(function (item) {
    item.addEventListener("click", function (event) {
      event.preventDefault();
      message.textContent = "This option is not available yet";
    });
  });
}

// ----- Register page -----
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  const steps = document.querySelectorAll(".step");
  const labels = document.querySelectorAll(".labels li");
  const names = ["Personal", "University", "Security", "Interests"];
  const errorBox = document.getElementById("errorBox");
  const backBtn = document.getElementById("backBtn");
  const nextBtn = document.getElementById("nextBtn");
  let current = 0; // first step is 0

  // Show only the current step and update the progress
  function showStep() {
    steps.forEach((step, i) => step.hidden = i !== current);
    labels.forEach((label, i) => label.classList.toggle("active", i === current));
    document.getElementById("stepText").textContent =
      `STEP ${current + 1} OF 4 · ${names[current]}`;
    document.getElementById("barFill").style.width = `${(current + 1) * 25}%`;
    backBtn.hidden = current === 0;
    nextBtn.textContent = current === steps.length - 1 ? "Create Account" : "Continue";
    errorBox.hidden = true;
  }

  // Return an error message, or "" if the step is fine
  function findError() {
    const required = steps[current].querySelectorAll("[data-required]");
    for (const input of required) {
      if (input.value.trim() === "") return "Please fill in all required fields.";
    }
    if (current === 1) {
      const email = document.getElementById("email").value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) return "Please enter a valid email address.";
    }
    if (current === 2) {
      const password = document.getElementById("password").value;
      const confirm = document.getElementById("confirm").value;
      if (password.length < 8) return "Password must be at least 8 characters.";
      if (password !== confirm) return "Passwords do not match.";
    }
    return "";
  }

  // Continue / Create Account
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const error = findError();
    if (error) {
      errorBox.textContent = error;
      errorBox.hidden = false;
    } else if (current < steps.length - 1) {
      current++;
      showStep();
    } else {
      registerForm.reset(); // clear everything, nothing is saved
      registerForm.hidden = true;
      document.getElementById("progress").hidden = true;
      document.getElementById("success").hidden = false;
    }
  });

  backBtn.addEventListener("click", function () {
    current--;
    showStep();
  });
}