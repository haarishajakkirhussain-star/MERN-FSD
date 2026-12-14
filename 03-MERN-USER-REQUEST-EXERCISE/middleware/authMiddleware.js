
const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

// Protect routes using JWT cookie
const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      const error = new Error("Not authorized, please login");
      error.statusCode = 401;
      throw error;
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      const error = new Error(
        err.name === "TokenExpiredError"
          ? "Token expired, please login again"
          : "Invalid token"
      );
      error.statusCode = 401;
      throw error;
    }

    const user = await User.findById(decoded.id);

    if (!user) {
      const error = new Error("User no longer exists");
      error.statusCode = 401;
      throw error;
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

// Check user role
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      const requiredRole = roles.length === 1 ? roles[0] : roles.join(" or ");
      const error = new Error(`Access denied: ${requiredRole} role required`);
      error.statusCode = 403;
      return next(error);
    }

    next();
  };
};

// Allow own profile or ADMIN
const ownProfileOrAdmin = (req, res, next) => {
  if (
    req.user._id.toString() !== req.params.id &&
    req.user.role !== "ADMIN"
  ) {
    const error = new Error(
      "Access denied: you can only access your own profile"
    );
    error.statusCode = 403;
    return next(error);
  }

  next();
};

module.exports = {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
};
