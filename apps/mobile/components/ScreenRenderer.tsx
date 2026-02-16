import React from "react";
import { View, StyleSheet } from "react-native";
import type { ScreenLayout, Component } from "@sdui/schema";
import { ComponentRegistry } from "./ComponentRegistry";

interface ScreenRendererProps {
  layout: ScreenLayout;
}

/**
 * ScreenRenderer - The core component that renders a server-driven UI
 * 
 * This component:
 * 1. Fetches JSON from the server
 * 2. Maps component types to React Native components
 * 3. Renders the layout dynamically
 */
export function ScreenRenderer({ layout }: ScreenRendererProps) {
  const { components, globalStyles } = layout;

  return (
    <View style={[styles.container, globalStyles && parseGlobalStyles(globalStyles)]}>
      {components.map((component) => (
        <ComponentRenderer key={component.id} component={component} />
      ))}
    </View>
  );
}

/**
 * ComponentRenderer - Renders individual components
 */
function ComponentRenderer({ component }: { component: Component }) {
  const ComponentImpl = ComponentRegistry[component.type];

  if (!ComponentImpl) {
    console.warn(`Unknown component type: ${component.type}`);
    return null;
  }

  // Pass props directly to the component
  // The component will handle className parsing via NativeWind or Tailwind utility
  return <ComponentImpl {...component.props} />;
}

/**
 * Parse global styles if needed
 */
function parseGlobalStyles(globalStyles: any) {
  const styles: any = {};

  if (globalStyles.backgroundColor) {
    styles.backgroundColor = globalStyles.backgroundColor;
  }

  if (globalStyles.padding) {
    styles.padding = globalStyles.padding;
  }

  return styles;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
