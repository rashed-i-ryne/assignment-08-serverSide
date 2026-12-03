import { ApiError } from "../utils/ApiError.js";

export const validateBody = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const fieldErrors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return next(new ApiError(400, "Validation failed", fieldErrors));
  }

  req.body = result.data;
  next();
};

export const validateParams = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.params);

  if (!result.success) {
    return next(
      new ApiError(400, result.error.issues[0]?.message || "Invalid route parameter")
    );
  }

  next();
};