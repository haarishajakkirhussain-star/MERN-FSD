const Request = require("../model/requestSchema");

const SAFE_USER_FIELDS = "name email role";
const REVIEWER_FIELDS = "name email";

const createRequest = (data) => Request.create(data);
const getMyRequests = (userId) => Request.find({ user: userId }).sort({ createdAt: -1 });
const getAllRequests = () => Request.find().populate("user", SAFE_USER_FIELDS).populate("reviewedBy", REVIEWER_FIELDS).sort({ createdAt: -1 });
const getRequestById = (id) => Request.findById(id).populate("user", SAFE_USER_FIELDS).populate("reviewedBy", REVIEWER_FIELDS);
const getRequestDocumentById = (id) => Request.findById(id);
const getRequestsByUser = (userId) => Request.find({ user: userId }).sort({ createdAt: -1 });

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  getRequestDocumentById,
  getRequestsByUser,
};
