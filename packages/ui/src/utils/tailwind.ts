/**
 * Tailwind Utility Parser
 * Maps Tailwind className strings to React Native styles
 */

export function applyTailwindClasses(className?: string): Record<string, any> {
  if (!className) return {};

  const classes = className.split(" ");
  const styles: Record<string, any> = {};

  classes.forEach((cls) => {
    // Padding
    if (cls.startsWith("p-")) {
      const value = parseInt(cls.replace("p-", "")) * 4;
      styles.padding = value;
    }
    if (cls.startsWith("px-")) {
      const value = parseInt(cls.replace("px-", "")) * 4;
      styles.paddingHorizontal = value;
    }
    if (cls.startsWith("py-")) {
      const value = parseInt(cls.replace("py-", "")) * 4;
      styles.paddingVertical = value;
    }

    // Margin
    if (cls.startsWith("m-")) {
      const value = parseInt(cls.replace("m-", "")) * 4;
      styles.margin = value;
    }
    if (cls.startsWith("mx-")) {
      const value = parseInt(cls.replace("mx-", "")) * 4;
      styles.marginHorizontal = value;
    }
    if (cls.startsWith("my-")) {
      const value = parseInt(cls.replace("my-", "")) * 4;
      styles.marginVertical = value;
    }

    // Background colors
    if (cls.startsWith("bg-")) {
      const colorMap: Record<string, string> = {
        "bg-blue-500": "#3B82F6",
        "bg-gray-100": "#F3F4F6",
        "bg-gray-800": "#1F2937",
        "bg-white": "#FFFFFF",
        "bg-black": "#000000",
        "bg-red-500": "#EF4444",
        "bg-green-500": "#10B981",
      };
      styles.backgroundColor = colorMap[cls] || "#FFFFFF";
    }

    // Text colors
    if (cls.startsWith("text-")) {
      const colorMap: Record<string, string> = {
        "text-blue-500": "#3B82F6",
        "text-gray-600": "#4B5563",
        "text-gray-800": "#1F2937",
        "text-white": "#FFFFFF",
        "text-black": "#000000",
      };
      styles.color = colorMap[cls];
    }

    // Border radius
    if (cls.startsWith("rounded")) {
      if (cls === "rounded") styles.borderRadius = 4;
      if (cls === "rounded-lg") styles.borderRadius = 8;
      if (cls === "rounded-xl") styles.borderRadius = 12;
      if (cls === "rounded-full") styles.borderRadius = 9999;
    }

    // Font size
    if (cls.startsWith("text-")) {
      const sizeMap: Record<string, number> = {
        "text-xs": 12,
        "text-sm": 14,
        "text-base": 16,
        "text-lg": 18,
        "text-xl": 20,
        "text-2xl": 24,
        "text-3xl": 30,
        "text-4xl": 36,
      };
      if (sizeMap[cls]) styles.fontSize = sizeMap[cls];
    }

    // Font weight
    if (cls.startsWith("font-")) {
      const weightMap: Record<string, string> = {
        "font-light": "300",
        "font-normal": "400",
        "font-medium": "500",
        "font-semibold": "600",
        "font-bold": "700",
      };
      styles.fontWeight = weightMap[cls];
    }

    // Flex
    if (cls === "flex") styles.display = "flex";
    if (cls === "flex-row") styles.flexDirection = "row";
    if (cls === "flex-col") styles.flexDirection = "column";
    if (cls === "items-center") styles.alignItems = "center";
    if (cls === "justify-center") styles.justifyContent = "center";
    if (cls === "justify-between") styles.justifyContent = "space-between";

    // Width & Height
    if (cls === "w-full") styles.width = "100%";
    if (cls === "h-full") styles.height = "100%";
  });

  return styles;
}
