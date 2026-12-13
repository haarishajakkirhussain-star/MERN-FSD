
const express = require("express");
const router = express.Router();

const {
  getUsers,
  getUser,
  updateUserDetails,
  deleteUserAccount,
} = require("../controller/userController");

const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
} = require("../middleware/authMiddleware");

// Get all users (ADMIN only)
router.get(
  "/",
  protect,
  authorizeRoles("ADMIN"),
  getUsers
);

// Get one user (own profile or ADMIN)
router.get(
  "/:id",
  protect,
  ownProfileOrAdmin,
  getUser
);

// Update user (own profile or ADMIN)
router.patch(
  "/:id",
  protect,
  ownProfileOrAdmin,
  updateUserDetails
);

// Delete user (ADMIN only)
router.delete(
  "/:id",
  protect,
  authorizeRoles("ADMIN"),
  deleteUserAccount
);

module.exports = router;
