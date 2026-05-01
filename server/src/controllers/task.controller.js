const { prisma } = require("../prisma");
const {
  createTaskSchema,
  updateTaskSchema,
  updateTaskStatusSchema,
  updateTaskProgressSchema,
} = require("../validators/task.validators");

function canAccessTask(user, task) {
  if (user.role === "ADMIN") return true;
  return task.createdById === user.id || task.assignedToId === user.id;
}

function getStatusForProgress(progress) {
  if (progress >= 100) return "DONE";
  if (progress <= 0) return "TODO";
  return "IN_PROGRESS";
}

function getProgressForStatus(status, currentProgress) {
  if (status === "DONE") return 100;
  if (status === "TODO") return 0;
  if (status === "IN_PROGRESS" && currentProgress <= 0) return 1;
  return currentProgress;
}

async function updateTaskProgress(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: "Task not found" });
    if (!canAccessTask(req.user, existing)) return res.status(403).json({ message: "Forbidden" });

    if (req.user.role !== "ADMIN") {
      if (!existing.assignedToId || existing.assignedToId !== req.user.id) {
        return res.status(403).json({ message: "Only the assignee can update progress" });
      }
    }

    const parsed = updateTaskProgressSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    const { progress } = parsed.data;
    const nextStatus = getStatusForProgress(progress);
    const data = { progress };

    if (existing.status !== nextStatus) {
      data.status = nextStatus;
      data.statusLogs = {
        create: {
          fromStatus: existing.status,
          toStatus: nextStatus,
          changedById: req.user.id,
        },
      };
    }

    const task = await prisma.task.update({
      where: { id },
      data,
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
      },
    });

    return res.json({ task });
  } catch (e) {
    return next(e);
  }
}

async function createTask(req, res, next) {
  try {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    const { title, description, priority, assignedToId, dueDate } = parsed.data;
    let finalAssignedToId = assignedToId ?? null;

    if (req.user.role !== "ADMIN") {
      if (finalAssignedToId && finalAssignedToId !== req.user.id) {
        return res.status(403).json({ message: "Members can only assign tasks to themselves" });
      }
      finalAssignedToId = req.user.id;
    }

    if (finalAssignedToId) {
      const target = await prisma.user.findUnique({ where: { id: finalAssignedToId } });
      if (!target) return res.status(404).json({ message: "Assigned user not found" });
      if (target.status !== "ACTIVE") return res.status(400).json({ message: "Assigned user is inactive" });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description: description ?? null,
        priority: priority ?? "MEDIUM",
        assignedToId: finalAssignedToId,
        dueDate: dueDate ? new Date(dueDate) : null,
        createdById: req.user.id,
        status: "TODO",
        statusLogs: {
          create: {
            fromStatus: null,
            toStatus: "TODO",
            changedById: req.user.id,
          },
        },
      },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
      },
    });

    return res.status(201).json({ task });
  } catch (e) {
    return next(e);
  }
}

async function listTasks(req, res, next) {
  try {
    const { status, assignedToId, createdById } = req.query;

    const where = {};

    if (status) where.status = String(status);
    if (assignedToId) where.assignedToId = String(assignedToId);
    if (createdById) where.createdById = String(createdById);

    if (req.user.role !== "ADMIN") {
      where.OR = [{ createdById: req.user.id }, { assignedToId: req.user.id }];
    }

    const tasks = await prisma.task.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
      },
    });

    return res.json({ tasks });
  } catch (e) {
    return next(e);
  }
}

async function getTask(req, res, next) {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({
      where: { id },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
      },
    });

    if (!task) return res.status(404).json({ message: "Task not found" });
    if (!canAccessTask(req.user, task)) return res.status(403).json({ message: "Forbidden" });

    return res.json({ task });
  } catch (e) {
    return next(e);
  }
}

async function updateTask(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: "Task not found" });
    if (!canAccessTask(req.user, existing)) return res.status(403).json({ message: "Forbidden" });

    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    const { title, description, priority, assignedToId, dueDate } = parsed.data;

    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (priority !== undefined) data.priority = priority;
    if (dueDate !== undefined) data.dueDate = dueDate ? new Date(dueDate) : null;

    if (assignedToId !== undefined) {
      if (req.user.role !== "ADMIN") {
        if (assignedToId && assignedToId !== req.user.id) {
          return res.status(403).json({ message: "Members can only assign tasks to themselves" });
        }
        data.assignedToId = req.user.id;
      } else {
        data.assignedToId = assignedToId;
      }
    }

    const task = await prisma.task.update({
      where: { id },
      data,
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
      },
    });

    return res.json({ task });
  } catch (e) {
    return next(e);
  }
}

async function updateTaskStatus(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: "Task not found" });
    if (!canAccessTask(req.user, existing)) return res.status(403).json({ message: "Forbidden" });

    const parsed = updateTaskStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    const { status } = parsed.data;

    if (existing.status === status) {
      const task = await prisma.task.findUnique({
        where: { id },
        include: {
          createdBy: { select: { id: true, name: true, email: true } },
          assignedTo: { select: { id: true, name: true, email: true } },
        },
      });
      return res.json({ task });
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        status,
        progress: getProgressForStatus(status, existing.progress),
        statusLogs: {
          create: {
            fromStatus: existing.status,
            toStatus: status,
            changedById: req.user.id,
          },
        },
      },
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        assignedTo: { select: { id: true, name: true, email: true } },
      },
    });

    return res.json({ task });
  } catch (e) {
    return next(e);
  }
}

async function statusTrack(req, res, next) {
  try {
    const { id } = req.params;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (!canAccessTask(req.user, task)) return res.status(403).json({ message: "Forbidden" });

    const logs = await prisma.taskStatusLog.findMany({
      where: { taskId: id },
      orderBy: { changedAt: "asc" },
      include: { changedBy: { select: { id: true, name: true, email: true } } },
    });

    return res.json({ logs });
  } catch (e) {
    return next(e);
  }
}

async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;

    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ message: "Task not found" });
    if (req.user.role !== "ADMIN" && existing.createdById !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await prisma.task.delete({ where: { id } });
    return res.status(204).send();
  } catch (e) {
    return next(e);
  }
}

module.exports = {
  createTask,
  listTasks,
  getTask,
  updateTask,
  updateTaskStatus,
  updateTaskProgress,
  statusTrack,
  deleteTask,
};
