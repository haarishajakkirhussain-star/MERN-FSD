const express = require("express");
const router = express.Router();
const { getUsers, getUser, getUserRequests, deleteUserAccount } = require("../controller/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));
router.get("/", getUsers);
router.get("/:id/requests", getUserRequests);
router.get("/:id", getUser);
router.delete("/:id", deleteUserAccount);
// Exercise 3 removes user PATCH and own-profile access; only ADMIN can use these routes.
module.exports = router;
