
const {
  registerUser,
  loginUser,
} = require("../service/authServices");

const generateToken = require("../utils/generateToken");

// Cookie settings
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};

// Remove password before sending user data
const removePassword = (user) => {
  const userData = user.toObject();
  delete userData.password;
  return userData;
};

// Register user
const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: removePassword(user),
    });
  } catch (error) {
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await loginUser(email, password);

    const token = generateToken(user._id);

    res.cookie("token", token, {
      ...cookieOptions,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: removePassword(user),
    });
  } catch (error) {
    next(error);
  }
};

// Logout user
const logout = (req, res) => {
  res.clearCookie("token", cookieOptions);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

// Get current user
const getMe = (req, res) => {
  res.status(200).json({
    success: true,
    data: removePassword(req.user),
  });
};

module.exports = {
  register,
  login,
  logout,
  getMe,
};
