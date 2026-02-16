import { z } from "zod";
import { ComponentSchema } from "./component-schema";

/**
 * Screen Metadata Schema
 */
export const ScreenMetadataSchema = z.object({
  screenId: z.string(),
  name: z.string(),
  description: z.string().optional(),
  version: z.number().default(1),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
  published: z.boolean().default(false),
});

/**
 * Screen Layout Schema
 * This represents the full JSON that the server sends
 */
export const ScreenLayoutSchema = z.object({
  metadata: ScreenMetadataSchema,
  components: z.array(ComponentSchema),
  globalStyles: z
    .object({
      backgroundColor: z.string().optional(),
      padding: z.number().optional(),
      className: z.string().optional(),
    })
    .optional(),
});

/**
 * API Response Schema for fetching screens
 */
export const ScreenResponseSchema = z.object({
  success: z.boolean(),
  data: ScreenLayoutSchema.optional(),
  error: z.string().optional(),
});

/**
 * API Request Schema for updating screens
 */
export const UpdateScreenRequestSchema = z.object({
  screenId: z.string(),
  components: z.array(ComponentSchema),
  metadata: ScreenMetadataSchema.partial().optional(),
  globalStyles: ScreenLayoutSchema.shape.globalStyles.optional(),
});
