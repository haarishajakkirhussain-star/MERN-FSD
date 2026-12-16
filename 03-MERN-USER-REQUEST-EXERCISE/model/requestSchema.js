
const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Loan applicant is required"],
    },

    loanType: {
      type: String,
      enum: ["PERSONAL", "HOME", "EDUCATION", "BUSINESS", "VEHICLE"],
      required: [true, "Loan type is required"],
    },

    amount: {
      type: Number,
      required: [true, "Loan amount is required"],
      min: [1000, "Loan amount must be at least 1000"],
    },

    purpose: {
      type: String,
      required: [true, "Loan purpose is required"],
      trim: true,
      minlength: [10, "Purpose must be at least 10 characters"],
      maxlength: [500, "Purpose cannot exceed 500 characters"],
    },

    employmentStatus: {
      type: String,
      enum: ["EMPLOYED", "SELF_EMPLOYED", "STUDENT", "UNEMPLOYED"],
      required: [true, "Employment status is required"],
    },

    annualIncome: {
      type: Number,
      required: [true, "Annual income is required"],
      min: [0, "Income cannot be negative"],
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "CANCELLED"],
      default: "PENDING",
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    remarks: {
      type: String,
      trim: true,
      maxlength: [300, "Remarks cannot exceed 300 characters"],
      default: "",
    },

    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);
