import type { ContainerComponent } from "@sdui/schema";
import React from "react";
import { View, StyleSheet } from "react-native";
import { applyTailwindClasses } from "../utils/tailwind";

/**
 * Container Component - React Native Version
 */
export const Container: React.FC<
  ContainerComponent["props"] & { children?: React.ReactNode }
> = ({ direction = "column", gap, padding, className, children }) => {
  const tailwindStyles = applyTailwindClasses(className);

  const containerStyle = {
    flexDirection: direction as "row" | "column",
    gap: gap,
    padding: padding,
  };

  return (
    <View style={[styles.container, containerStyle, tailwindStyles]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
  },
});
