import { Router } from "express";
import * as eventController from "../controllers/event.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody, validateParams } from "../middleware/validate.middleware.js";
import {
  createEventSchema,
  objectIdParamSchema,
  updateEventSchema,
} from "../validators/event.validator.js";

const router = Router();

// Public discovery routes
router.get("/", eventController.listUpcomingEvents);
router.get("/recent", eventController.listRecentUpcomingEvents);

// Protected user-owned listing (must stay above /:id)
router.get("/my-events", requireAuth, eventController.listMyCreatedEvents);

// Public single event details
router.get(
  "/:id",
  validateParams(objectIdParamSchema("id")),
  eventController.getSingleEvent
);

// Protected event CRUD
router.post(
  "/",
  requireAuth,
  validateBody(createEventSchema),
  eventController.createNewEvent
);

router.put(
  "/:id",
  requireAuth,
  validateParams(objectIdParamSchema("id")),
  validateBody(updateEventSchema),
  eventController.updateEvent
);

router.patch(
  "/:id",
  requireAuth,
  validateParams(objectIdParamSchema("id")),
  validateBody(updateEventSchema),
  eventController.updateEvent
);

router.delete(
  "/:id",
  requireAuth,
  validateParams(objectIdParamSchema("id")),
  eventController.deleteEvent
);

export default router;