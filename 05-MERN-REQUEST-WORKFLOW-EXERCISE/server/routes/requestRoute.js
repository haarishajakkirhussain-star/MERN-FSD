const router = require("express").Router();
const c = require("../controller/requestController");
const { protect, allowRoles } = require("../middleware/authMiddleware");

router.use(protect);
router.post("/", allowRoles("USER"), c.create);
router.get("/my", allowRoles("USER"), c.mine);
router.get("/", allowRoles("ADMIN"), c.all);
router.get("/:id", c.one);
router.patch("/:id", c.edit);
router.patch("/:id/submit", c.submit);
router.delete("/:id", c.discard);
router.patch("/:id/cancel", c.cancel);
router.patch("/:id/status", allowRoles("ADMIN"), c.decide);

module.exports = router;
