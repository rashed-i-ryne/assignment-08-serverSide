import { MongoClient } from "mongodb";
import { env } from "./env.js";

const client = new MongoClient(env.mongodbUri);
export const db = client.db(env.mongodbDbName);

export const collections = {
  events: () => db.collection("events"),
  joinedEvents: () => db.collection("joined_events"),
  users: () => db.collection("user"),
};

const ensureIndexes = async () => {
  await collections.events().createIndex({ eventDate: 1 });
  await collections.events().createIndex({ creatorEmail: 1 });
  await collections.joinedEvents().createIndex(
    { eventId: 1, userEmail: 1 },
    { unique: true }
  );
  await collections.joinedEvents().createIndex({ userEmail: 1 });
};

let isConnected = false;

export const connectToMongoDB = async () => {
  if (!isConnected) {
    await client.connect();
    await ensureIndexes();
    isConnected = true;
    console.log(`Connected to MongoDB database: ${env.mongodbDbName}`);
  }
  return db;
};