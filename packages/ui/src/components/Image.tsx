import type { ImageComponent } from "@sdui/schema";
import React from "react";

/**
 * Image Component - Web Version
 */
export const Image: React.FC<ImageComponent["props"]> = ({
  url,
  alt = "",
  aspectRatio,
  className = "",
}) => {
  const style = aspectRatio ? { aspectRatio } : {};

  return (
    <div className={`image-component ${className}`}>
      <img src={url} alt={alt} style={style} />
    </div>
  );
};
