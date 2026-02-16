import type { TextComponent } from "@sdui/schema";
import React from "react";
import { Text as RNText, StyleSheet } from "react-native";
import { applyTailwindClasses } from "../utils/tailwind";

/**
 * Text Component - React Native Version
 */
export const Text: React.FC<TextComponent["props"]> = ({
  content,
  variant = "body",
  className,
  align,
}) => {
  const tailwindStyles = applyTailwindClasses(className);

  const getVariantStyle = () => {
    switch (variant) {
      case "h1":
        return styles.h1;
      case "h2":
        return styles.h2;
      case "h3":
        return styles.h3;
      case "caption":
        return styles.caption;
      default:
        return styles.body;
    }
  };

  const alignStyle = align ? { textAlign: align } : {};

  return (
    <RNText style={[getVariantStyle(), tailwindStyles, alignStyle]}>
      {content}
    </RNText>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontSize: 32,
    fontWeight: "bold",
  },
  h2: {
    fontSize: 24,
    fontWeight: "bold",
  },
  h3: {
    fontSize: 20,
    fontWeight: "600",
  },
  body: {
    fontSize: 16,
  },
  caption: {
    fontSize: 12,
    color: "#666",
  },
});
