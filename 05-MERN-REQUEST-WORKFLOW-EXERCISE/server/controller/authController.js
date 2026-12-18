const { registerUser, authenticateUser } = require("../service/authServices");
const { generateToken, cookieOptions } = require("../utils/generateToken");

const register = async (req, res, next) => {
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password || age === undefined)
      return res.status(400).json({ success: false, message: "Name, email, password and age are required" });
    const user = await registerUser({ name, email, password, age });
    res.status(201).json({ success: true, message: "User registered successfully", data: user });
  } catch (e) { next(e); }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required" });
    const user = await authenticateUser(email, password);
    res.cookie("token", generateToken(user._id), cookieOptions());
    res.status(200).json({ success: true, message: "Login successful", data: user });
  } catch (e) { next(e); }
};

const logout = (req, res) => {
  res.clearCookie("token", { ...cookieOptions(), maxAge: 0 });
  res.status(200).json({ success: true, message: "Logged out successfully", data: null });
};

const getMe = (req, res) => res.status(200).json({ success: true, message: "Profile fetched successfully", data: req.user });

module.exports = { register, login, logout, getMe };
