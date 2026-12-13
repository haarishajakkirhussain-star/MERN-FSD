
const mongoose = require("mongoose");

const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../service/userServices");

// Remove password from response
const removePassword = (user) => {
  const userData = user.toObject();
  delete userData.password;
  return userData;
};

// Get all users
const getUsers = async (req, res, next) => {
  try {
    const users = await getAllUsers();

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: users.map(removePassword),
    });
  } catch (error) {
    next(error);
  }
};

// Get one user
const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      const error = new Error("Invalid user id");
      error.statusCode = 400;
      throw error;
    }

    const user = await getUserById(id);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: removePassword(user),
    });
  } catch (error) {
    next(error);
  }
};

// Update user
const updateUserDetails = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      const error = new Error("Invalid user id");
      error.statusCode = 400;
      throw error;
    }

    if (Object.keys(req.body).length === 0) {
      const error = new Error("No fields provided to update");
      error.statusCode = 400;
      throw error;
    }

    // Only ADMIN can change a role
    if (
      Object.prototype.hasOwnProperty.call(req.body, "role") &&
      req.user.role !== "ADMIN"
    ) {
      const error = new Error("Only ADMIN can change a role");
      error.statusCode = 403;
      throw error;
    }

    const allowedFields = [
      "name",
      "email",
      "password",
      "age",
      "role",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      const error = new Error("No fields provided to update");
      error.statusCode = 400;
      throw error;
    }

    const user = await updateUser(id, updateData);

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: removePassword(user),
    });
  } catch (error) {
    next(error);
  }
};

// Delete user
const deleteUserAccount = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      const error = new Error("Invalid user id");
      error.statusCode = 400;
      throw error;
    }

    await deleteUser(id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  getUser,
  updateUserDetails,
  deleteUserAccount,
};
