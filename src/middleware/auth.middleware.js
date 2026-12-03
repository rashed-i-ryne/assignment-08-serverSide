import { createRemoteJWKSet, jwtVerify } from "jose";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

const jwksUrl = new URL("/api/auth/jwks", env.betterAuthUrl);
const JWKS = createRemoteJWKSet(jwksUrl);

export const requireAuth = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Authentication required. Missing Bearer token.");
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      throw new ApiError(401, "Authentication required. Empty token.");
    }

    const { payload } = await jwtVerify(token, JWKS, {
      issuer: env.betterAuthUrl,
      audience: env.betterAuthUrl,
    });

    if (!payload.email || !payload.sub) {
      throw new ApiError(401, "Invalid token claims.");
    }

    req.user = {
      id: String(payload.sub),
      email: String(payload.email).toLowerCase(),
      name: payload.name ? String(payload.name) : "Community Member",
    };

    next();
  } catch (error) {
    if (error instanceof ApiError) {
      return next(error);
    }
    return next(new ApiError(401, "Invalid or expired authentication token."));
  }
};