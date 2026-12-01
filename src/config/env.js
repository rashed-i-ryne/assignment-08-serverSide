import "dotenv/config";

const getRequiredEnv = (key) => {
  const value = process.env[key];
  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 8000,
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  mongodbUri: getRequiredEnv("MONGODB_URI"),
  mongodbDbName: process.env.MONGODB_DB_NAME || "assignment09_db",
  betterAuthSecret: getRequiredEnv("BETTER_AUTH_SECRET"),
  betterAuthUrl: process.env.BETTER_AUTH_URL || "http://localhost:8000",
};