const bcrypt = require("bcryptjs");

const { prisma } = require("../prisma");
const { signToken } = require("../utils/jwt");
const { signupSchema, loginSchema } = require("../validators/auth.validators");

async function signup(req, res, next) {
  try {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    const { name, email, password } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ message: "Email already in use" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, passwordHash },
      select: { id: true, name: true, email: true, role: true, status: true, createdAt: true },
    });

    const token = signToken({ sub: user.id, role: user.role });
    return res.status(201).json({ user, token });
  } catch (e) {
    return next(e);
  }
}

async function login(req, res, next) {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validation error", details: parsed.error.flatten() });
    }

    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    if (user.status !== "ACTIVE") return res.status(403).json({ message: "User is inactive" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken({ sub: user.id, role: user.role });

    return res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status },
      token,
    });
  } catch (e) {
    return next(e);
  }
}

module.exports = { signup, login };
