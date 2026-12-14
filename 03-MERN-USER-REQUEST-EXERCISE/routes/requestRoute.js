const express = require("express");
const router = express.Router();
const { protect, authorizeRoles } = require("../middleware/authMiddleware");
const controller = require("../controller/requestController");

router.use(protect);
router.post("/", authorizeRoles("USER"), controller.create);
router.get("/my", authorizeRoles("USER"), controller.getMine);
router.get("/", authorizeRoles("ADMIN"), controller.getAll);
router.get("/:id", controller.getOne);
router.patch("/:id", controller.update);
router.patch("/:id/cancel", controller.cancel);
router.patch("/:id/status", authorizeRoles("ADMIN"), controller.decide);
// Intentionally no DELETE /:id route: requests are cancelled, not deleted.
module.exports = router;
