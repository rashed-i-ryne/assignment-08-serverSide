import { ObjectId } from "mongodb";
import { collections } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";

export const getUpcomingEvents = async () => {
  const now = new Date();
  return collections
    .events()
    .find({ eventDate: { $gt: now } })
    .sort({ eventDate: 1 })
    .toArray();
};

export const getRecentUpcomingEvents = async (limit = 6) => {
  const now = new Date();
  return collections
    .events()
    .find({ eventDate: { $gt: now } })
    .sort({ eventDate: 1 })
    .limit(limit)
    .toArray();
};

export const getEventById = async (eventId) => {
  const event = await collections
    .events()
    .findOne({ _id: new ObjectId(eventId) });

  if (!event) {
    throw new ApiError(404, "Event not found.");
  }

  return event;
};

export const getEventsByCreator = async (creatorEmail) => {
  return collections
    .events()
    .find({ creatorEmail })
    .sort({ eventDate: 1 })
    .toArray();
};

export const createEvent = async (payload, user) => {
  const now = new Date();
  const newEvent = {
    title: payload.title,
    description: payload.description,
    eventType: payload.eventType,
    thumbnailUrl: payload.thumbnailUrl,
    location: payload.location,
    eventDate: new Date(payload.eventDate),
    creatorEmail: user.email,
    creatorName: user.name,
    createdAt: now,
    updatedAt: now,
  };

  const result = await collections.events().insertOne(newEvent);
  return {
    _id: result.insertedId,
    ...newEvent,
  };
};

export const updateOwnedEvent = async (eventId, payload, userEmail) => {
  const existingEvent = await getEventById(eventId);

  if (existingEvent.creatorEmail !== userEmail) {
    throw new ApiError(403, "You are not authorized to update this event.");
  }

  const updatedFields = {
    title: payload.title,
    description: payload.description,
    eventType: payload.eventType,
    thumbnailUrl: payload.thumbnailUrl,
    location: payload.location,
    eventDate: new Date(payload.eventDate),
    updatedAt: new Date(),
  };

  await collections
    .events()
    .updateOne({ _id: new ObjectId(eventId) }, { $set: updatedFields });

  return {
    ...existingEvent,
    ...updatedFields,
  };
};

export const deleteOwnedEvent = async (eventId, userEmail) => {
  const existingEvent = await getEventById(eventId);

  if (existingEvent.creatorEmail !== userEmail) {
    throw new ApiError(403, "You are not authorized to delete this event.");
  }

  const objectId = new ObjectId(eventId);
  await collections.events().deleteOne({ _id: objectId });
  await collections.joinedEvents().deleteMany({ eventId: objectId });

  return { deletedId: eventId };
};