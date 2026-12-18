const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  loanType: { type: String, enum: ["HOME", "PERSONAL", "EDUCATION", "VEHICLE"], required: [true, "Loan type is required"] },
  amount: { type: Number, required: true, min: [10000, "Amount must be at least 10000"], max: [10000000, "Amount cannot exceed 10000000"] },
  tenureMonths: { type: Number, required: true, min: 6, max: 360, validate: { validator: Number.isInteger, message: "Tenure must be a whole number" } },
  purpose: { type: String, required: true, trim: true, minlength: 10, maxlength: 200 },
  status: { type: String, enum: ["DRAFT", "PENDING", "APPROVED", "REJECTED", "CANCELLED"], default: "DRAFT" },
  submittedAt: Date,
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  remarks: { type: String, trim: true, maxlength: 300 },
  reviewedAt: Date,
  isDeleted: { type: Boolean, default: false },
  deletedAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Request", requestSchema);
