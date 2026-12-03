import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { db } from "./config/db.js";
import { env } from "./config/env.js";

const hasGoogleCredentials =
  Boolean(env.googleClientId) && Boolean(env.googleClientSecret);

const isSecureEnv =
  env.nodeEnv === "production" ||
  Boolean(env.betterAuthUrl?.startsWith("https://"));

const normalizedClientUrl = env.clientUrl?.replace(/\/+$/, "");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  secret: env.betterAuthSecret,
  baseURL: env.betterAuthUrl,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  ...(hasGoogleCredentials
    ? {
        socialProviders: {
          google: {
            clientId: env.googleClientId,
            clientSecret: env.googleClientSecret,
          },
        },
      }
    : {}),
  advanced: {
    useSecureCookies: isSecureEnv,
    defaultCookieAttributes: isSecureEnv
      ? {
          sameSite: "none",
          secure: true,
        }
      : {},
  },
  plugins: [jwt()],
  trustedOrigins: [normalizedClientUrl].filter(Boolean),
});