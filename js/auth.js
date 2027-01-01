/* Sign-in and registration. Nothing is sent or saved. */
const $ = id => document.getElementById(id);

// ----- Show or hide passwords -----
function setPassword(button, show) {
  button.parentElement.querySelector("input").type = show ? "text" : "password";
  button.querySelector(".icon").textContent = show ? "visibility_off" : "visibility";
  button.setAttribute("aria-label", show ? "Hide password" : "Show password");
  button.setAttribute("aria-pressed", show);
}
document.querySelectorAll(".eye").forEach(button => {
  button.addEventListener("click", () => setPassword(button, button.getAttribute("aria-pressed") !== "true"));
});

// ----- Validation -----
function findProblem(input) {
  const value = input.value.trim();
  if (input.required && value === "") return "This field is required.";
  if (input.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  if (input.id === "confirm") return input.value === $("password").value ? "" : "Passwords do not match.";
  if (input.autocomplete === "new-password" && input.value.length < 8) return "Use at least 8 characters.";
  return "";
}

function validate(input) {
  const problem = findProblem(input);
  $(input.id + "Error").textContent = problem;
  input.parentElement.classList.toggle("invalid", problem !== "");
  input.setAttribute("aria-invalid", problem !== "");
  return problem === "";
}

// Check every required field inside a form or step; focus the first wrong one
function validateAll(container) {
  const wrong = [...container.querySelectorAll("input[required]")].filter(input => !validate(input));
  if (wrong.length) wrong[0].focus();
  return wrong.length === 0;
}

// Re-check a field while the user corrects it
document.addEventListener("input", event => {
  if (event.target.getAttribute("aria-invalid") === "true") validate(event.target);
});

// ----- Sign in -----
function setupLogin(form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    $("message").textContent = validateAll(form)
      ? "Demo only: you are not signed in. Sign-in will work once the backend is connected."
      : "";
  });
  $("forgot").addEventListener("click", () => {
    $("message").textContent = "Password reset is a future feature.";
  });
}

// ----- Registration -----
function setupRegister(form) {
  const steps = form.querySelectorAll(".step");
  const labels = document.querySelectorAll(".labels li");
  let current = 0;

  function showStep() {
    steps.forEach((step, i) => step.hidden = i !== current);
    labels.forEach((label, i) => {
      label.classList.toggle("active", i === current);
      label.classList.toggle("done", i < current);
    });
    $("stepText").textContent = `Step ${current + 1} of ${steps.length}: ${labels[current].dataset.name}`;
    $("barFill").style.width = `${(current / (steps.length - 1)) * 100}%`;
    $("backBtn").hidden = current === 0;
    $("nextBtn").textContent = current === steps.length - 1 ? "Create Account" : "Continue";
    document.querySelectorAll(".eye").forEach(button => setPassword(button, false));
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!validateAll(steps[current])) return;

    if (current < steps.length - 1) {
      current++;
      showStep();
      const first = steps[current].querySelector("input, select");
      first.focus();
    } else {
      form.reset(); // clear everything, including passwords
      form.hidden = true;
      $("progress").hidden = true;
      $("success").hidden = false;
      $("success").focus();
    }
  });

  $("backBtn").addEventListener("click", () => { current--; showStep(); });
  $("birth").max = new Date().toISOString().split("T")[0];
}

if ($("loginForm")) setupLogin($("loginForm"));
if ($("registerForm")) setupRegister($("registerForm"));
