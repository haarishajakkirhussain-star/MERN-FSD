
const mongoose = require("mongoose");

const {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  getRequestDocumentById,
} = require("../service/requestServices");

const fail = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw fail("Invalid request id", 400);
  }
};

const ensurePending = (request) => {
  if (request.status !== "PENDING") {
    throw fail(`Request is already ${request.status} and cannot be changed`, 409);
  }
};

const ensureOwner = (request, user) => {
  if (!request.user.equals(user._id)) {
    throw fail("Access denied: only the owner can edit or cancel this request", 403);
  }
};

const create = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    const request = await createRequest({
      user: req.user._id,
      title,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const getMine = async (req, res, next) => {
  try {
    const requests = await getMyRequests(req.user._id);

    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const requests = await getAllRequests();

    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const getOne = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const request = await getRequestById(req.params.id);

    if (!request) throw fail("Request not found", 404);

    if (
      req.user.role !== "ADMIN" &&
      !request.user?._id.equals(req.user._id)
    ) {
      throw fail("Access denied: you can only access your own requests", 403);
    }

    res.status(200).json({
      success: true,
      message: "Request fetched successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const request = await getRequestDocumentById(req.params.id);

    if (!request) throw fail("Request not found", 404);

    ensureOwner(request, req.user);
    ensurePending(request);

    const allowed = ["title", "description"];
    const keys = Object.keys(req.body || {});

    if (keys.some((key) => !allowed.includes(key))) {
      throw fail("Only title and description can be edited", 400);
    }

    if (keys.length === 0) {
      throw fail("No fields provided to update", 400);
    }

    keys.forEach((key) => {
      request[key] = req.body[key];
    });

    await request.save();

    res.status(200).json({
      success: true,
      message: "Request updated successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const cancel = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const request = await getRequestDocumentById(req.params.id);

    if (!request) throw fail("Request not found", 404);

    ensureOwner(request, req.user);
    ensurePending(request);

    request.status = "CANCELLED";

    await request.save();

    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const decide = async (req, res, next) => {
  try {
    validateId(req.params.id);

    const request = await getRequestDocumentById(req.params.id);

    if (!request) throw fail("Request not found", 404);

    ensurePending(request);

    const { status, remarks = "" } = req.body || {};

    if (!["APPROVED", "REJECTED"].includes(status)) {
      throw fail("Status must be APPROVED or REJECTED", 400);
    }

    if (status === "REJECTED" && !String(remarks).trim()) {
      throw fail("Remarks are required when rejecting a request", 400);
    }

    request.status = status;
    request.remarks = String(remarks).trim();
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();

    await request.save();

    res.status(200).json({
      success: true,
      message:
        status === "APPROVED"
          ? "Request approved successfully"
          : "Request rejected successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  create,
  getMine,
  getAll,
  getOne,
  update,
  cancel,
  decide,
};
