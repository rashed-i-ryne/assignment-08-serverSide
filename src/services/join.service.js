import { ObjectId } from "mongodb";
import { collections } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { getEventById } from "./event.service.js";

export const joinEvent = async (eventId, user) => {
  const event = await getEventById(eventId);

  if (new Date(event.eventDate).getTime() <= Date.now()) {
    throw new ApiError(400, "Cannot join an event that has already passed.");
  }

  const eventObjectId = new ObjectId(eventId);

  const alreadyJoined = await collections.joinedEvents().findOne({
    eventId: eventObjectId,
    userEmail: user.email,
  });

  if (alreadyJoined) {
    throw new ApiError(409, "You have already joined this event.");
  }

  const joinRecord = {
    eventId: eventObjectId,
    userId: user.id,
    userEmail: user.email,
    joinedAt: new Date(),
  };

  const result = await collections.joinedEvents().insertOne(joinRecord);

  return {
    _id: result.insertedId,
    ...joinRecord,
  };
};

export const leaveEvent = async (eventId, userEmail) => {
  const result = await collections.joinedEvents().deleteOne({
    eventId: new ObjectId(eventId),
    userEmail,
  });

  if (result.deletedCount === 0) {
    throw new ApiError(404, "You have not joined this event.");
  }

  return { joined: false };
};

export const getUserJoinedEvents = async (userEmail) => {
  const pipeline = [
    { $match: { userEmail } },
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
  const record = await collections.joinedEvents().findOne({
    eventId: new ObjectId(eventId),
    userEmail,
  });
  return Boolean(record);
};