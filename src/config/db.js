import { MongoClient } from "mongodb";
import { env } from "./env.js";

const client = new MongoClient(env.mongodbUri);
export const db = client.db(env.mongodbDbName);

let isConnected = false;

export const connectToMongoDB = async () => {
  if (!isConnected) {
    await client.connect();
    isConnected = true;
    console.log(`Connected to MongoDB database: ${env.mongodbDbName}`);
  }
  return db;
};