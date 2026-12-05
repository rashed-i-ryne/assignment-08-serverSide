import { ObjectId } from "mongodb";
import { collections } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { getEventById } from "./event.service.js";

const normalizeEmail = (email) => email?.trim().toLowerCase() || "";

export const joinEvent = async (eventId, user) => {
  if (!ObjectId.isValid(eventId)) {
    throw new ApiError(400, "Invalid event ID format.");
  }

  const event = await getEventById(eventId);

  if (new Date(event.eventDate).getTime() <= Date.now()) {
    throw new ApiError(400, "Cannot join an event that has already passed.");
  }

  const eventObjectId = new ObjectId(eventId);
  const userEmail = normalizeEmail(user.email);

  const alreadyJoined = await collections.joinedEvents().findOne({
    eventId: eventObjectId,
    userEmail,
  });

  if (alreadyJoined) {
    throw new ApiError(409, "You have already joined this event.");
  }

  const joinRecord = {
    eventId: eventObjectId,
    userId: user.id,
    userEmail,
    joinedAt: new Date(),
  };

  const result = await collections.joinedEvents().insertOne(joinRecord);

  return {
    _id: result.insertedId,
    ...joinRecord,
  };
};

export const leaveEvent = async (eventId, userEmail) => {
  if (!ObjectId.isValid(eventId)) {
    throw new ApiError(400, "Invalid event ID format.");
  }

  const normalizedEmail = normalizeEmail(userEmail);

  const result = await collections.joinedEvents().deleteOne({
    eventId: new ObjectId(eventId),
    userEmail: normalizedEmail,
  });

  if (result.deletedCount === 0) {
    throw new ApiError(404, "You have not joined this event.");
  }

  return { joined: false };
};

export const getUserJoinedEvents = async (userEmail) => {
  const normalizedEmail = normalizeEmail(userEmail);

  const pipeline = [
    { $match: { userEmail: normalizedEmail } },
    {
      $lookup: {
        from: "events",
        localField: "eventId",
        foreignField: "_id",
        as: "event",
      },
    },
    { $unwind: "$event" },
    { $sort: { "event.eventDate": 1 } },
    {
      $project: {
        _id: 1,
        joinedAt: 1,
        event: 1,
      },
    },
  ];

  return collections.joinedEvents().aggregate(pipeline).toArray();
};

export const checkUserJoinedStatus = async (eventId, userEmail) => {
  if (!ObjectId.isValid(eventId)) {
    return false;
  }

  const normalizedEmail = normalizeEmail(userEmail);

  const record = await collections.joinedEvents().findOne({
    eventId: new ObjectId(eventId),
    userEmail: normalizedEmail,
  });
  return Boolean(record);
};