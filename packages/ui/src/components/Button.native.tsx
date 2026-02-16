import type { ButtonComponent } from "@sdui/schema";
import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { applyTailwindClasses } from "../utils/tailwind";

/**
 * Button Component - React Native Version
 */
export const Button: React.FC<ButtonComponent["props"]> = ({
  label,
  variant = "primary",
  size = "md",
  className,
  disabled = false,
  onPress,
}) => {
  const tailwindStyles = applyTailwindClasses(className);

  const getVariantStyle = () => {
    switch (variant) {
      case "primary":
        return styles.primary;
      case "secondary":
        return styles.secondary;
      case "outline":
        return styles.outline;
      case "ghost":
        return styles.ghost;
      default:
        return styles.primary;
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case "sm":
        return styles.sm;
      case "md":
        return styles.md;
      case "lg":
        return styles.lg;
      default:
        return styles.md;
    }
  };

  return (
    <Pressable
      style={[styles.base, getVariantStyle(), getSizeStyle(), tailwindStyles, disabled && styles.disabled]}
      disabled={disabled}
      onPress={() => console.log("Button pressed:", onPress)}
    >
      <Text style={[styles.text, variant === "outline" && styles.outlineText]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: "#3B82F6",
  },
  secondary: {
    backgroundColor: "#6B7280",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#3B82F6",
  },
  ghost: {
    backgroundColor: "transparent",
  },
  sm: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  md: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  lg: {
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  text: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  outlineText: {
    color: "#3B82F6",
  },
  disabled: {
    opacity: 0.5,
  },
});
