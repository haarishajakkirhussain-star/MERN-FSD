const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

const editable = ["loanType", "amount", "tenureMonths", "purpose"];
const populateFields = query => query.populate("user", "name email role").populate("reviewedBy", "name email");

const validateId = id => mongoose.Types.ObjectId.isValid(id);
const visibleRequest = async (id, viewer) => {
  if (!validateId(id)) { const e = new Error("Invalid request id"); e.statusCode = 400; throw e; }
  const request = await populateFields(Request.findOne({ _id: id, isDeleted: { $ne: true } }));
  if (!request) { const e = new Error("Request not found"); e.statusCode = 404; throw e; }
  if (viewer.role === "ADMIN" && request.status === "DRAFT") {
    const e = new Error("Request not found"); e.statusCode = 404; throw e;
  }
  if (viewer.role === "USER" && !request.user._id.equals(viewer._id)) {
    const e = new Error("Access denied: you can only access your own requests"); e.statusCode = 403; throw e;
  }
  return request;
};
const fail = (message, statusCode) => { const e = new Error(message); e.statusCode = statusCode; throw e; };
const ensureOwner = (request, user) => {
  if (!request.user._id.equals(user._id)) fail("Access denied: only the owner can edit, submit, cancel or discard this request", 403);
};

const createDraft = async (userId, body) => {
  const doc = await Request.create({
    user: userId, loanType: body.loanType, amount: body.amount,
    tenureMonths: body.tenureMonths, purpose: body.purpose
  });
  return populateFields(Request.findById(doc._id));
};
const listMine = async userId => populateFields(Request.find({ user: userId, isDeleted: { $ne: true } }).sort({ createdAt: -1 }));
const listAll = async () => populateFields(Request.find({ status: { $ne: "DRAFT" }, isDeleted: { $ne: true } }).sort({ createdAt: -1 }));
const getOne = async (id, viewer) => visibleRequest(id, viewer);

const updateDraft = async (id, user, body) => {
  const request = await visibleRequest(id, user); ensureOwner(request, user);
  if (request.status !== "DRAFT") fail("Only DRAFT requests can be edited", 409);
  const keys = Object.keys(body || {});
  if (!keys.length) fail("No fields provided to update", 400);
  if (keys.some(k => !editable.includes(k))) fail("Only loanType, amount, tenureMonths and purpose can be edited", 400);
  const doc = await Request.findById(id);
  keys.forEach(k => { doc[k] = body[k]; });
  await doc.save();
  return populateFields(Request.findById(id));
};
const submitDraft = async (id, user) => {
  const request = await visibleRequest(id, user); ensureOwner(request, user);
  if (request.status !== "DRAFT") fail("Only DRAFT requests can be submitted", 409);
  const doc = await Request.findById(id); doc.status = "PENDING"; doc.submittedAt = new Date(); await doc.save();
  return populateFields(Request.findById(id));
};
const discardDraft = async (id, user) => {
  const request = await visibleRequest(id, user); ensureOwner(request, user);
  if (request.status !== "DRAFT") fail("Only DRAFT requests can be discarded", 409);
  await Request.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() });
};
const cancelPending = async (id, user) => {
  const request = await visibleRequest(id, user); ensureOwner(request, user);
  if (request.status !== "PENDING") fail("Only PENDING requests can be cancelled", 409);
  const doc = await Request.findById(id); doc.status = "CANCELLED"; await doc.save();
  return populateFields(Request.findById(id));
};
const decidePending = async (id, admin, { status, remarks }) => {
  const request = await visibleRequest(id, admin);
  if (request.status !== "PENDING") fail("Only PENDING requests can be approved or rejected", 409);
  if (!["APPROVED", "REJECTED"].includes(status)) fail("Status must be APPROVED or REJECTED", 400);
  if (status === "REJECTED" && !String(remarks || "").trim()) fail("Remarks are required when rejecting a request", 400);
  if (remarks && remarks.length > 300) fail("Remarks cannot exceed 300 characters", 400);
  const doc = await Request.findById(id);
  doc.status = status; doc.reviewedBy = admin._id; doc.reviewedAt = new Date(); doc.remarks = String(remarks || "").trim();
  await doc.save();
  return populateFields(Request.findById(id));
};

module.exports = { createDraft, listMine, listAll, getOne, updateDraft, submitDraft, discardDraft, cancelPending, decidePending };
