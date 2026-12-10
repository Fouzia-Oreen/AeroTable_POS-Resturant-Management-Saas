
import { Router } from "express";

import { prisma } from "../../lib/prisma.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    return res.status(200).json({
      success: true,
      message: "AeroTable API is healthy",
      services: {
        api: "operational",
        database: "connected"
      },
      timestamp: new Date().toISOString()
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: "Database connection failed",
      services: {
        api: "operational",
        database: "unavailable"
      }
    });
  }
});

export default router;
