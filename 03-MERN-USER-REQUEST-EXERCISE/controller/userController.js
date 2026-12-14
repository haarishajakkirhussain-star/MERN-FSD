const mongoose = require("mongoose");
const { getAllUsers, getUserById, getRequestsOfUser, deleteUser } = require("../service/userServices");

const removePassword = (user) => {
  const data = user.toObject();
  delete data.password;
  return data;
};
const invalidId = () => {
  const error = new Error("Invalid user id");
  error.statusCode = 400;
  return error;
};

const getUsers = async (req, res, next) => {
  try {
    const users = await getAllUsers();
    res.status(200).json({ success: true, message: "Users fetched successfully", count: users.length, data: users.map(removePassword) });
  } catch (error) { next(error); }
};

const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) throw invalidId();
    const user = await getUserById(id);
    if (!user) {
      const error = new Error("User not found"); error.statusCode = 404; throw error;
    }
    res.status(200).json({ success: true, message: "User fetched successfully", data: removePassword(user) });
  } catch (error) { next(error); }
};

const getUserRequests = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) throw invalidId();
    const user = await getUserById(id);
    if (!user) {
      const error = new Error("User not found"); error.statusCode = 404; throw error;
    }
    const requests = await getRequestsOfUser(id);
    res.status(200).json({ success: true, message: "Requests fetched successfully", count: requests.length, data: requests });
  } catch (error) { next(error); }
};

const deleteUserAccount = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) throw invalidId();
    const result = await deleteUser(id);
    res.status(200).json({ success: true, message: "User and their requests deleted successfully", deletedRequests: result.deletedRequests });
  } catch (error) { next(error); }
};

module.exports = { getUsers, getUser, getUserRequests, deleteUserAccount };
