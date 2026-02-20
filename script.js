const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const result = document.getElementById("result");

function setError(input, errorEl, message) {
  errorEl.textContent = message;
  if (message) input.classList.add("invalid");
  else input.classList.remove("invalid");
}

function clearResult() {
  result.className = "result";
  result.style.display = "none";
  result.textContent = "";
}

function showResultOk(message) {
  result.className = "result ok";
  result.textContent = message;
  result.style.display = "block";
}

function showResultBad(message) {
  result.className = "result bad";
  result.textContent = message;
  result.style.display = "block";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearResult();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  let isValid = true;

  // a) не повинно бути порожніх полів
  if (!name) {
    setError(nameInput, nameError, "Введіть ім’я.");
    isValid = false;
  } else setError(nameInput, nameError, "");

  if (!email) {
    setError(emailInput, emailError, "Введіть email.");
    isValid = false;
  } else setError(emailInput, emailError, "");

  if (!password) {
    setError(passwordInput, passwordError, "Введіть пароль.");
    isValid = false;
  } else setError(passwordInput, passwordError, "");

  if (!confirmPassword) {
    setError(confirmPasswordInput, confirmPasswordError, "Підтвердіть пароль.");
    isValid = false;
  } else setError(confirmPasswordInput, confirmPasswordError, "");

  // b) email має містити @
  if (email && !email.includes("@")) {
    setError(emailInput, emailError, "Email має містити символ @.");
    isValid = false;
  }

  // c) довжина пароля >= 6
  if (password && password.length < 6) {
    setError(passwordInput, passwordError, "Пароль має бути не менше 6 символів.");
    isValid = false;
  }

  // d) паролі співпадають
  if (password && confirmPassword && password !== confirmPassword) {
    setError(confirmPasswordInput, confirmPasswordError, "Паролі не співпадають.");
    isValid = false;
  }

  if (isValid) {
    showResultOk("✅ Успішно! Форма пройшла перевірку.");
    form.reset();
  } else {
    showResultBad("❌ Перевірте помилки у формі та спробуйте ще раз.");
  }
});