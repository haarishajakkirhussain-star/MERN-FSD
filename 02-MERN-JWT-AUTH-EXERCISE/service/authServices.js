
const User = require("../model/userSchema");

// Register a new user
const registerUser = async (userData) => {
  const { name, email, password, age } = userData;

  const user = await User.create({
    name,
    email,
    password,
    age,
    role: "USER",
  });

  return user;
};

// Find user by email
const findUserByEmail = async (email) => {
  return await User.findOne({ email }).select("+password");
};

// Login user
const loginUser = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("User not found with this email");
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new Error("Incorrect password");
  }

  return user;
};

module.exports = {
  registerUser,
  findUserByEmail,
  loginUser,
};
