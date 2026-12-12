const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running successfully"
  });
});
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error(
      "Failed to start server:",
      error.message
    );

    process.exit(1);
  }
};
startServer();