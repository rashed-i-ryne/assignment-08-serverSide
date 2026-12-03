import { asyncHandler } from "../utils/asyncHandler.js";
import * as userService from "../services/user.service.js";

export const getMyProfile = asyncHandler(async (req, res) => {
  const profile = await userService.getUserProfileByEmail(req.user.email);
  res.status(200).json({
    success: true,
    data: profile,
  });
});

export const updateMyProfile = asyncHandler(async (req, res) => {
  const updated = await userService.updateUserProfile(req.user.email, req.body);
  res.status(200).json({
    success: true,
    message: "Profile updated successfully.",
    data: updated,
  });
});