import { z } from "zod";
import {
  ComponentSchema,
  HeroComponentSchema,
  ButtonComponentSchema,
  CardComponentSchema,
  TextComponentSchema,
  ImageComponentSchema,
  ContainerComponentSchema,
  SpacerComponentSchema,
} from "./component-schema";
import {
  ScreenLayoutSchema,
  ScreenMetadataSchema,
  ScreenResponseSchema,
  UpdateScreenRequestSchema,
} from "./screen-schema";

// Infer TypeScript types from Zod schemas
export type Component = z.infer<typeof ComponentSchema>;
export type HeroComponent = z.infer<typeof HeroComponentSchema>;
export type ButtonComponent = z.infer<typeof ButtonComponentSchema>;
export type CardComponent = z.infer<typeof CardComponentSchema>;
export type TextComponent = z.infer<typeof TextComponentSchema>;
export type ImageComponent = z.infer<typeof ImageComponentSchema>;
export type ContainerComponent = z.infer<typeof ContainerComponentSchema>;
export type SpacerComponent = z.infer<typeof SpacerComponentSchema>;

export type ScreenLayout = z.infer<typeof ScreenLayoutSchema>;
export type ScreenMetadata = z.infer<typeof ScreenMetadataSchema>;
export type ScreenResponse = z.infer<typeof ScreenResponseSchema>;
export type UpdateScreenRequest = z.infer<typeof UpdateScreenRequestSchema>;

/**
 * Helper type for component registry
 * Maps component types to their corresponding React components
 */
export type ComponentRegistry = {
  [K in Component["type"]]: any;
};
