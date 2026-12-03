import { asyncHandler } from "../utils/asyncHandler.js";
import * as eventService from "../services/event.service.js";

export const listUpcomingEvents = asyncHandler(async (_req, res) => {
  const events = await eventService.getUpcomingEvents();
  res.status(200).json({
    success: true,
    count: events.length,
    data: events,
  });
});

export const listRecentUpcomingEvents = asyncHandler(async (_req, res) => {
  const events = await eventService.getRecentUpcomingEvents(6);
  res.status(200).json({
    success: true,
    count: events.length,
    data: events,
  });
});

export const getSingleEvent = asyncHandler(async (req, res) => {
  const event = await eventService.getEventById(req.params.id);
  res.status(200).json({
    success: true,
    data: event,
  });
});

export const listMyCreatedEvents = asyncHandler(async (req, res) => {
  const events = await eventService.getEventsByCreator(req.user.email);
  res.status(200).json({
    success: true,
    count: events.length,
    data: events,
  });
});

export const createNewEvent = asyncHandler(async (req, res) => {
  const created = await eventService.createEvent(req.body, req.user);
  res.status(201).json({
    success: true,
    message: "Event created successfully.",
    data: created,
  });
});

export const updateEvent = asyncHandler(async (req, res) => {
  const updated = await eventService.updateOwnedEvent(
    req.params.id,
    req.body,
    req.user.email
  );
  res.status(200).json({
    success: true,
    message: "Event updated successfully.",
    data: updated,
  });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const result = await eventService.deleteOwnedEvent(
    req.params.id,
    req.user.email
  );
  res.status(200).json({
    success: true,
    message: "Event deleted successfully.",
    data: result,
  });
});