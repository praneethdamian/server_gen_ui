import type { ContainerComponent } from "@sdui/schema";
import React from "react";

/**
 * Container Component - Web Version
 */
export const Container: React.FC<
  ContainerComponent["props"] & { children?: React.ReactNode }
> = ({ direction = "column", gap, padding, className = "", children }) => {
  const style: React.CSSProperties = {
    display: "flex",
    flexDirection: direction === "row" ? "row" : "column",
    gap: gap ? `${gap}px` : undefined,
    padding: padding ? `${padding}px` : undefined,
  };

  return (
    <div className={`container-component ${className}`} style={style}>
      {children}
    </div>
  );
};
