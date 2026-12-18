export function validateRequest(values) {
  const errors = [];
  if (!["HOME", "PERSONAL", "EDUCATION", "VEHICLE"].includes(values.loanType)) errors.push("Select a valid loan type");
  const amount = Number(values.amount);
  if (!values.amount || !Number.isFinite(amount) || amount < 10000 || amount > 10000000) errors.push("Amount must be between 10000 and 10000000");
  const tenure = Number(values.tenureMonths);
  if (!values.tenureMonths || !Number.isInteger(tenure) || tenure < 6 || tenure > 360) errors.push("Tenure must be a whole number from 6 to 360");
  const purpose = String(values.purpose || "").trim();
  if (purpose.length < 10 || purpose.length > 200) errors.push("Purpose must be 10 to 200 characters");
  return errors;
}
export const errorMessage = error => error.response?.data?.message || error.message || "Something went wrong";
