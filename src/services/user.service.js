import { collections } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";

export const getUserProfileByEmail = async (email) => {
  const user = await collections.users().findOne({ email });
  if (!user) {
    throw new ApiError(404, "User profile not found.");
  }

  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    image: user.image || "",
    createdAt: user.createdAt,
  };
};

export const updateUserProfile = async (email, payload) => {
  const result = await collections
    .users()
    .findOneAndUpdate(
      { email },
      {
        $set: {
          name: payload.name,
          image: payload.image,
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after" }
    );

  if (!result) {
    throw new ApiError(404, "User profile not found.");
  }

  return {
    id: String(result._id),
    name: result.name,
    email: result.email,
    image: result.image || "",
    updatedAt: result.updatedAt,
  };
};