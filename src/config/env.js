import "dotenv/config";

const getRequiredEnv = (key) => {
  const value = process.env[key];
  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value.trim();
};

const extractDbNameFromUri = (uri) => {
  try {
    const withoutQuery = uri.split("?")[0];
    const lastSlashIndex = withoutQuery.lastIndexOf("/");
    if (lastSlashIndex !== -1) {
      const dbSegment = withoutQuery.slice(lastSlashIndex + 1).trim();
      if (dbSegment) return dbSegment;
    }
  } catch {
    // Fallback below
  }
  return "assignment08_db";
};

const mongodbUri = getRequiredEnv("MONGODB_URI");

export const env = {
  nodeEnv: (process.env.NODE_ENV || "development").trim(),
  port: Number(process.env.PORT) || 8000,
  clientUrl: (process.env.CLIENT_URL || "http://localhost:3000").trim(),
  mongodbUri,
  mongodbDbName:
    (process.env.MONGODB_DB_NAME || "").trim() ||
    extractDbNameFromUri(mongodbUri),
  betterAuthSecret: getRequiredEnv("BETTER_AUTH_SECRET"),
  betterAuthUrl: (process.env.BETTER_AUTH_URL || "http://localhost:8000").trim(),
  googleClientId: (process.env.GOOGLE_CLIENT_ID || "").trim(),
  googleClientSecret: (process.env.GOOGLE_CLIENT_SECRET || "").trim(),
};