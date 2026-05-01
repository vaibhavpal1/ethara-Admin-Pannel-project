const { prisma } = require("../prisma");
const { roleChangeSchema, userStatusSchema } = require("../validators/admin.validators");

async function changeUserRole(req, res, next) {
  try {
    const { id } = req.params;

    const parsed = roleChangeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    if (id === req.user.id) {
      return res.status(400).json({ message: "You cannot change your own role" });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { role: parsed.data.role },
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    return res.json({ user: updated });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ message: "User not found" });
    return next(e);
  }
}

async function changeUserStatus(req, res, next) {
  try {
    const { id } = req.params;

    const parsed = userStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    if (id === req.user.id) {
      return res.status(400).json({ message: "You cannot change your own status" });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { status: parsed.data.status },
      select: { id: true, name: true, email: true, role: true, status: true },
    });

    return res.json({ user: updated });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ message: "User not found" });
    return next(e);
  }
}

module.exports = { changeUserRole, changeUserStatus };
