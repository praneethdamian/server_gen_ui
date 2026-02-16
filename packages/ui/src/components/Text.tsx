import type { TextComponent } from "@sdui/schema";
import React from "react";

/**
 * Text Component - Web Version
 */
export const Text: React.FC<TextComponent["props"]> = ({
  content,
  variant = "body",
  className = "",
  align,
}) => {
  const Tag = variant === "h1" || variant === "h2" || variant === "h3" ? variant : "p";
  const alignStyle = align ? { textAlign: align } : {};

  return (
    <Tag className={`text-${variant} ${className}`} style={alignStyle}>
      {content}
    </Tag>
  );
};
