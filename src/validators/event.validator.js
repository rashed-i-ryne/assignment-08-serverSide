import { z } from "zod";
import { ObjectId } from "mongodb";

export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Blood Donation",
  "Education",
  "Disaster Relief",
  "Community Kitchen",
  "Healthcare Camp",
];

const validDateSchema = z
  .string({ required_error: "Event date is required" })
  .refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "Please provide a valid date",
  });

const futureDateSchema = validDateSchema.refine(
  (val) => new Date(val).getTime() > Date.now(),
  {
    message: "Event date must be in the future",
  }
);

export const createEventSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title cannot exceed 120 characters"),
  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(15, "Description must be at least 15 characters")
    .max(2000, "Description cannot exceed 2000 characters"),
  eventType: z.enum(EVENT_TYPES, {
    errorMap: () => ({ message: "Please select a valid event type" }),
  }),
  thumbnailUrl: z
    .string({ required_error: "Thumbnail image URL is required" })
    .trim()
    .url("Please provide a valid image URL"),
  location: z
    .string({ required_error: "Location is required" })
    .trim()
    .min(3, "Location must be at least 3 characters")
    .max(160, "Location cannot exceed 160 characters"),
  eventDate: futureDateSchema,
});

export const updateEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title cannot exceed 120 characters")
    .optional(),
  description: z
    .string()
    .trim()
    .min(15, "Description must be at least 15 characters")
    .max(2000, "Description cannot exceed 2000 characters")
    .optional(),
  eventType: z
    .enum(EVENT_TYPES, {
      errorMap: () => ({ message: "Please select a valid event type" }),
    })
    .optional(),
  thumbnailUrl: z
    .string()
    .trim()
    .url("Please provide a valid image URL")
    .optional(),
  location: z
    .string()
    .trim()
    .min(3, "Location must be at least 3 characters")
    .max(160, "Location cannot exceed 160 characters")
    .optional(),
  eventDate: validDateSchema.optional(),
});

export const objectIdParamSchema = (paramName = "id") =>
  z.object({
    [paramName]: z.string().refine((val) => ObjectId.isValid(val), {
      message: `Invalid ${paramName} format`,
    }),
  });