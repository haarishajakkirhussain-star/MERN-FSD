require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../model/userSchema");

(async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_AGE } = process.env;
    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in server/.env first");
    await connectDB();
    const email = ADMIN_EMAIL.toLowerCase().trim();
    const existing = await User.findOne({ email });
    if (existing) {
      if (existing.role !== "ADMIN") throw new Error("That email already belongs to a USER. Choose a different ADMIN_EMAIL.");
      console.log("ADMIN already exists:", email);
    } else {
      await User.create({ name: ADMIN_NAME, email, password: ADMIN_PASSWORD, age: Number(ADMIN_AGE || 30), role: "ADMIN" });
      console.log("ADMIN created:", email);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
