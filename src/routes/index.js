import { Router } from "express";
import eventRoutes from "./event.routes.js";
import joinRoutes from "./join.routes.js";
import userRoutes from "./user.routes.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy",
  });
});

router.use("/events", eventRoutes);
router.use("/joins", joinRoutes);
router.use("/users", userRoutes);

export default router;