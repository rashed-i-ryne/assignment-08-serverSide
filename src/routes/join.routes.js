import { Router } from "express";
import * as joinController from "../controllers/join.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateParams } from "../middleware/validate.middleware.js";
import { objectIdParamSchema } from "../validators/event.validator.js";

const router = Router();

router.get("/my-joins", requireAuth, joinController.listMyJoinedEvents);
router.get("/my", requireAuth, joinController.listMyJoinedEvents);

router.get(
  "/status/:eventId",
  requireAuth,
  validateParams(objectIdParamSchema("eventId")),
  joinController.getJoinStatus
);

router.post(
  "/:eventId",
  requireAuth,
  validateParams(objectIdParamSchema("eventId")),
  joinController.joinCommunityEvent
);

router.delete(
  "/:eventId",
  requireAuth,
  validateParams(objectIdParamSchema("eventId")),
  joinController.leaveCommunityEvent
);

export default router;