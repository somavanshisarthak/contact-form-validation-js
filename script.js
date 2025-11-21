const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("nameError"),
    validator: (value) => value.trim() !== "",
    message: "Name is required.",
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("emailError"),
    validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: "Enter a valid email address.",
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("messageError"),
    validator: (value) => value.trim() !== "",
    message: "Message is required.",
  },
};

const setError = (fieldKey, text) => {
  const { error, input } = fields[fieldKey];
  error.textContent = text;
  input.classList.toggle("input-error", Boolean(text));
};

const clearErrors = () => {
  Object.keys(fields).forEach((key) => setError(key, ""));
  successMessage.textContent = "";
};

const validateField = (fieldKey) => {
  const { input, validator, message } = fields[fieldKey];
  const valid = validator(input.value);
  setError(fieldKey, valid ? "" : message);
  return valid;
};

const validateForm = () => {
  return Object.keys(fields).reduce((isValid, key) => validateField(key) && isValid, true);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  if (validateForm()) {
    successMessage.textContent = "Message sent! We will reply soon.";
    form.reset();
  }
});

Object.keys(fields).forEach((key) => {
  fields[key].input.addEventListener("input", () => {
    if (fields[key].error.textContent) {
      validateField(key);
    }
  });
});

