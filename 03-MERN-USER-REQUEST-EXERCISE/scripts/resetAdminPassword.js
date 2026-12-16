
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../model/userSchema");

const resetAdminPassword = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const admin = await User.findOne({
      role: "ADMIN",
    }).select("+password");

    if (!admin) {
      console.log("Admin account not found");
      return;
    }

    const newPassword = process.env.ADMIN_PASSWORD;

    if (!newPassword) {
      console.log("ADMIN_PASSWORD is missing in .env");
      return;
    }

    admin.password = newPassword;
    await admin.save();

    console.log("Admin password updated successfully!");
    console.log("Admin email:", admin.email);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetAdminPassword();
