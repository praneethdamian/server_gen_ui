import { Hero } from "@sdui/ui";
import { Button } from "@sdui/ui";
import { Card } from "@sdui/ui";
import { Text } from "@sdui/ui";
import { Image } from "@sdui/ui";
import { Container } from "@sdui/ui";
import { Spacer } from "@sdui/ui";

/**
 * ComponentRegistry - Maps component type strings to React Native components
 * 
 * This is the "lookup table" that the ScreenRenderer uses to convert
 * JSON type strings (e.g., "Hero", "Button") into actual React components.
 * 
 * The shared @sdui/ui package provides .native.tsx versions of these components
 * which are automatically resolved by React Native bundler.
 */
export const ComponentRegistry = {
  Hero: Hero,
  Button: Button,
  Card: Card,
  Text: Text,
  Image: Image,
  Container: Container,
  Spacer: Spacer,
} as const;

/**
 * Type-safe component types
 */
export type ComponentType = keyof typeof ComponentRegistry;
