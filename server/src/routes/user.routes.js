const express = require("express");
const { requireAuth } = require("../middlewares/auth");
const { me, listUsers, changePassword } = require("../controllers/user.controller");

const router = express.Router();

router.get("/me", requireAuth, me);
router.patch("/me/password", requireAuth, changePassword);
router.get("/", requireAuth, listUsers);

module.exports = router;
