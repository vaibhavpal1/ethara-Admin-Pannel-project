const express = require("express");
const { requireAuth, requireRole } = require("../middlewares/auth");
const { changeUserRole, changeUserStatus } = require("../controllers/admin.controller");

const router = express.Router();

router.patch("/users/:id/role", requireAuth, requireRole("ADMIN"), changeUserRole);
router.patch("/users/:id/status", requireAuth, requireRole("ADMIN"), changeUserStatus);

module.exports = router;
