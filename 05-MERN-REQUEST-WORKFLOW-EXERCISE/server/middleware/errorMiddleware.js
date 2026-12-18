const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";
  let errors;

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed";
    errors = Object.values(err.errors).map(e => e.message);
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid request id";
  } else if (statusCode >= 500) {
    message = "Internal server error";
    console.error(err);
  }

  res.status(statusCode).json({ success: false, message, ...(errors ? { errors } : {}) });
};

module.exports = errorMiddleware;
