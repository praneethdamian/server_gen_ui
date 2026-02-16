import type { HeroComponent } from "@sdui/schema";
import React from "react";

/**
 * Hero Component - Web Version
 */
export const Hero: React.FC<HeroComponent["props"]> = ({
  title,
  subtitle,
  imageUrl,
  className = "",
  ctaText,
  ctaLink,
}) => {
  return (
    <div className={`hero-component ${className}`}>
      {imageUrl && (
        <div className="hero-image">
          <img src={imageUrl} alt={title} />
        </div>
      )}
      <div className="hero-content">
        <h1 className="hero-title">{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        {ctaText && (
          <a href={ctaLink || "#"} className="hero-cta">
            {ctaText}
          </a>
        )}
      </div>
    </div>
  );
};
