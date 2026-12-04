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

export const HubDestinationSchema = z.object({
  id: z.string().min(1),
  indexLabel: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  domain: z.string().min(1),
  url: z.string().url().optional(),
  status: DestinationStatusSchema,
  category: DestinationCategorySchema,
  accessLabel: z.string().min(1),
  scene: DestinationSceneSchema,
});
export type HubDestination = z.infer<typeof HubDestinationSchema>;
