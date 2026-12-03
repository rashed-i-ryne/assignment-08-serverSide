import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { updateProfileSchema } from "../validators/user.validator.js";

const router = Router();

router.get("/profile", requireAuth, userController.getMyProfile);
router.patch(
  "/profile",
  requireAuth,
  validateBody(updateProfileSchema),
  userController.updateMyProfile
);

export default router;