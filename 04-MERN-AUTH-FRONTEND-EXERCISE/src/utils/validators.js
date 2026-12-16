const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

export function validateRegister(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.password) errors.password = "Password is required.";
  else if (!PASSWORD.test(values.password)) {
    errors.password = "Password must be at least 8 characters with uppercase, lowercase and a special character.";
  }
  const age = Number(values.age);
  if (values.age === "" || !Number.isInteger(age) || age < 18) {
    errors.age = "Age must be a whole number, 18 or above.";
  }
  return errors;
}

export function validateLogin(values) {
  const errors = {};
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.password) errors.password = "Password is required.";
  return errors;
}

export function getErrorMessage(error) {
  if (!error.response) return "Cannot reach the server. Please try again.";
  return error.response.data?.message || "Something went wrong. Please try again.";
}

export function getBackendErrors(error) {
  const errors = error.response?.data?.errors;
  if (!Array.isArray(errors)) return [];
  return errors.map((item) =>
    typeof item === "string" ? item : item.message || JSON.stringify(item)
  );
}