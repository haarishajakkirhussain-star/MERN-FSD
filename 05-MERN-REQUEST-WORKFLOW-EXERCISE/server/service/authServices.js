const User = require("../model/userSchema");

const registerUser = async ({ name, email, password, age }) => {
  const existing = await User.findOne({ email: String(email || "").toLowerCase().trim() });
  if (existing) {
    const error = new Error("Email already exists"); error.statusCode = 409; throw error;
  }
  const user = await User.create({ name, email, password, age });
  return User.findById(user._id).select("-password");
};

const authenticateUser = async (email, password) => {
  const user = await User.findOne({ email: String(email || "").toLowerCase().trim() }).select("+password");
  if (!user) { const e = new Error("User not found with this email"); e.statusCode = 404; throw e; }
  if (!(await user.comparePassword(password))) { const e = new Error("Incorrect password"); e.statusCode = 401; throw e; }
  user.password = undefined;
  return user;
};

module.exports = { registerUser, authenticateUser };
