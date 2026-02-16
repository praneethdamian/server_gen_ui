import type { HeroComponent } from "@sdui/schema";
import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { applyTailwindClasses } from "../utils/tailwind";

/**
 * Hero Component - React Native Version
 */
export const Hero: React.FC<HeroComponent["props"]> = ({
  title,
  subtitle,
  imageUrl,
  className,
  ctaText,
  ctaLink,
}) => {
  const tailwindStyles = applyTailwindClasses(className);

  return (
    <View style={[styles.container, tailwindStyles]}>
      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        {ctaText && (
          <Pressable style={styles.cta}>
            <Text style={styles.ctaText}>{ctaText}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  image: {
    width: "100%",
    height: 300,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  cta: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
