const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const getAllUsers = () => User.find();
const getUserById = (id) => User.findById(id);
const getRequestsOfUser = (id) => Request.find({ user: id }).sort({ createdAt: -1 });

// Exercise 3: delete the user's requests before deleting the user.
const deleteUser = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  if (user.role === "ADMIN") {
    const error = new Error("ADMIN account cannot be deleted");
    error.statusCode = 403;
    throw error;
  }
  const result = await Request.deleteMany({ user: id });
  await User.findByIdAndDelete(id);
  return { user, deletedRequests: result.deletedCount };
};

module.exports = { getAllUsers, getUserById, getRequestsOfUser, deleteUser };
