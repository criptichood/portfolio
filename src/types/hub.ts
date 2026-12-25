import { z } from "zod";

export const DestinationSceneSchema = z.enum([
  "idea-board",
  "sitestories",
  "tools",
  "learn",
]);
export type DestinationScene = z.infer<typeof DestinationSceneSchema>;

export const DestinationStatusSchema = z.enum(["live", "coming-soon"]);
export type DestinationStatus = z.infer<typeof DestinationStatusSchema>;

export const DestinationCategorySchema = z.enum([
  "flagship",
  "byok-tool",
  "learn",
  "product",
]);
export type DestinationCategory = z.infer<typeof DestinationCategorySchema>;

export const HubPreviewImageSchema = z.object({
  src: z.string().url(),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  caption: z.string().min(1),
  initialFocus: z.object({
    x: z.number().min(0).max(1),
    y: z.number().min(0).max(1),
  }),
});
export type HubPreviewImage = z.infer<typeof HubPreviewImageSchema>;

export const HubPhoneScreenshotSchema = z.object({
  slot: z.enum(["left", "center", "right"]),
  device: z.enum(["iphone", "android"]),
  label: z.string().min(1),
  src: z.string().min(1).optional(),
  alt: z.string().min(1),
});
export type HubPhoneScreenshot = z.infer<typeof HubPhoneScreenshotSchema>;

export const HubDestinationSchema = z.object({
  id: z.string().min(1),
  indexLabel: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  domain: z.string().min(1).optional(),
  url: z.string().url().optional(),
  status: DestinationStatusSchema,
  category: DestinationCategorySchema,
  accessLabel: z.string().min(1),
  scene: DestinationSceneSchema,
  previewImage: HubPreviewImageSchema.optional(),
  phoneScreenshots: z.array(HubPhoneScreenshotSchema).length(3).optional(),
});
export type HubDestination = z.infer<typeof HubDestinationSchema>;
