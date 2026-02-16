import { z } from "zod";

/**
 * Base Component Schema
 * All components share these base properties
 */
export const BaseComponentSchema = z.object({
  id: z.string(),
  type: z.string(),
  className: z.string().optional(), // Tailwind utility classes
  testID: z.string().optional(),
});

/**
 * Hero Component Schema
 */
export const HeroComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Hero"),
  props: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    imageUrl: z.string().url().optional(),
    className: z.string().optional(),
    ctaText: z.string().optional(),
    ctaLink: z.string().optional(),
  }),
});

/**
 * Button Component Schema
 */
export const ButtonComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Button"),
  props: z.object({
    label: z.string(),
    variant: z.enum(["primary", "secondary", "outline", "ghost"]).default("primary"),
    size: z.enum(["sm", "md", "lg"]).default("md"),
    className: z.string().optional(),
    onPress: z.string().optional(), // Action identifier
    disabled: z.boolean().optional(),
  }),
});

/**
 * Card Component Schema
 */
export const CardComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Card"),
  props: z.object({
    title: z.string(),
    description: z.string().optional(),
    imageUrl: z.string().url().optional(),
    className: z.string().optional(),
    footer: z.string().optional(),
  }),
});

/**
 * Text Component Schema
 */
export const TextComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Text"),
  props: z.object({
    content: z.string(),
    variant: z.enum(["h1", "h2", "h3", "body", "caption"]).default("body"),
    className: z.string().optional(),
    align: z.enum(["left", "center", "right"]).optional(),
  }),
});

/**
 * Image Component Schema
 */
export const ImageComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Image"),
  props: z.object({
    url: z.string().url(),
    alt: z.string().optional(),
    aspectRatio: z.string().optional(), // e.g., "16/9", "1/1"
    className: z.string().optional(),
  }),
});

/**
 * Container Component Schema
 * Can contain other components
 */
export const ContainerComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Container"),
  props: z.object({
    direction: z.enum(["row", "column"]).default("column"),
    gap: z.number().optional(),
    padding: z.number().optional(),
    className: z.string().optional(),
  }),
  children: z.lazy(() => z.array(ComponentSchema)).optional(),
});

/**
 * Spacer Component Schema
 */
export const SpacerComponentSchema = BaseComponentSchema.extend({
  type: z.literal("Spacer"),
  props: z.object({
    height: z.number().optional(),
    width: z.number().optional(),
    className: z.string().optional(),
  }),
});

/**
 * Union of all component types
 * This is the discriminated union that ensures type safety
 */
export const ComponentSchema: z.ZodType<any> = z.discriminatedUnion("type", [
  HeroComponentSchema,
  ButtonComponentSchema,
  CardComponentSchema,
  TextComponentSchema,
  ImageComponentSchema,
  ContainerComponentSchema,
  SpacerComponentSchema,
]);

/**
 * Component Manifest
 * Defines all available component types and their configs
 */
export const ComponentManifest = {
  Hero: HeroComponentSchema,
  Button: ButtonComponentSchema,
  Card: CardComponentSchema,
  Text: TextComponentSchema,
  Image: ImageComponentSchema,
  Container: ContainerComponentSchema,
  Spacer: SpacerComponentSchema,
} as const;

export type ComponentType = keyof typeof ComponentManifest;
