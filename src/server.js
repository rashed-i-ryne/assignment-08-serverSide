import { createApp } from "./app.js";
import { connectToMongoDB } from "./config/db.js";
import { env } from "./config/env.js";

const startServer = async () => {
  try {
    await connectToMongoDB();
    const app = createApp();

    app.listen(env.port, () => {
      console.log(`GoodRoots server listening on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start GoodRoots server:", error);
    process.exit(1);
  }
};

startServer();