import type { SpacerComponent } from "@sdui/schema";
import React from "react";
import { View } from "react-native";
import { applyTailwindClasses } from "../utils/tailwind";

/**
 * Spacer Component - React Native Version
 */
export const Spacer: React.FC<SpacerComponent["props"]> = ({
  height,
  width,
  className,
}) => {
  const tailwindStyles = applyTailwindClasses(className);

  return <View style={[{ height, width }, tailwindStyles]} />;
};
