import type { SpacerComponent } from "@sdui/schema";
import React from "react";

/**
 * Spacer Component - Web Version
 */
export const Spacer: React.FC<SpacerComponent["props"]> = ({
  height,
  width,
  className = "",
}) => {
  const style: React.CSSProperties = {
    height: height ? `${height}px` : undefined,
    width: width ? `${width}px` : undefined,
  };

  return <div className={`spacer-component ${className}`} style={style} />;
};
