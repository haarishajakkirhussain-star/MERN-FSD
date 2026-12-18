require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const authRoute = require("./routes/authRoute");
const requestRoute = require("./routes/requestRoute");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

app.get("/health", (req, res) => res.status(200).json({ success: true, message: "Server is healthy" }));
app.use("/api/auth", authRoute);
app.use("/api/requests", requestRoute);
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use(errorMiddleware);

const start = async () => {
  try {
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server is running on port ${port}`));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};
start();

module.exports = app;
