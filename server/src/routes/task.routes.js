const express = require("express");
const { requireAuth, requireRole } = require("../middlewares/auth");
const {
  createTask,
  listTasks,
  getTask,
  updateTask,
  updateTaskStatus,
  updateTaskProgress,
  statusTrack,
  deleteTask,
} = require("../controllers/task.controller");

const router = express.Router();

router.post("/", requireAuth, requireRole("ADMIN"), createTask);
router.get("/", requireAuth, listTasks);
router.get("/:id", requireAuth, getTask);
router.patch("/:id", requireAuth, updateTask);
router.patch("/:id/status", requireAuth, updateTaskStatus);
router.patch("/:id/progress", requireAuth, updateTaskProgress);
router.get("/:id/status-track", requireAuth, statusTrack);
router.delete("/:id", requireAuth, deleteTask);

module.exports = router;
