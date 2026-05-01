const { z } = require("zod");

const roleChangeSchema = z.object({
  role: z.enum(["ADMIN", "MEMBER"]),
});

const userStatusSchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE"]),
});

module.exports = { roleChangeSchema, userStatusSchema };
