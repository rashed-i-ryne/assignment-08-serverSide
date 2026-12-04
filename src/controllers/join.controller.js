import { asyncHandler } from "../utils/asyncHandler.js";
import * as joinService from "../services/join.service.js";

export const joinCommunityEvent = asyncHandler(async (req, res) => {
  const joinRecord = await joinService.joinEvent(req.params.eventId, req.user);
  res.status(201).json({
    success: true,
    message: "You have successfully joined this event.",
    data: joinRecord,
  });
});

export const leaveCommunityEvent = asyncHandler(async (req, res) => {
  const result = await joinService.leaveEvent(
    req.params.eventId,
    req.user.email
  );
  res.status(200).json({
    success: true,
    message: "You have left this event.",
    data: result,
  });
});

export const listMyJoinedEvents = asyncHandler(async (req, res) => {
  const joinedEvents = await joinService.getUserJoinedEvents(req.user.email);
  res.status(200).json({
    success: true,
    count: joinedEvents.length,
    data: joinedEvents,
  });
});

export const getJoinStatus = asyncHandler(async (req, res) => {
  const joined = await joinService.checkUserJoinedStatus(
    req.params.eventId,
    req.user.email
  );
  res.status(200).json({
    success: true,
    data: { joined },
  });
});