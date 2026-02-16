import type { ImageComponent } from "@sdui/schema";
import React from "react";
import { Image as RNImage, StyleSheet } from "react-native";
import { applyTailwindClasses } from "../utils/tailwind";

/**
 * Image Component - React Native Version
 */
export const Image: React.FC<ImageComponent["props"]> = ({
  url,
  alt,
  aspectRatio,
  className,
}) => {
  const tailwindStyles = applyTailwindClasses(className);
  const aspectRatioValue = aspectRatio ? parseFloat(aspectRatio.replace("/", "/")) : undefined;

  const imageStyles = [styles.image, tailwindStyles];
  if (aspectRatioValue && aspectRatioValue > 0) {
    imageStyles.push({ aspectRatio: aspectRatioValue });
  }

  return (
    <RNImage
      source={{ uri: url }}
      style={imageStyles}
      resizeMode="cover"
      accessibilityLabel={alt}
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: "100%",
  },
});
