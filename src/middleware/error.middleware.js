import { ApiError } from "../utils/ApiError.js";
import { env } from "../config/env.js";

export const notFoundHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler = (err, _req, res, _next) => {
  if (err?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "You have already joined this event.",
    });
  }

  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message =
    err instanceof ApiError
      ? err.message
      : "An unexpected internal server error occurred.";

  if (env.nodeEnv !== "production" && !(err instanceof ApiError)) {
    console.error("Unhandled Server Error:", err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(err instanceof ApiError && err.errors ? { errors: err.errors } : {}),
  });
};