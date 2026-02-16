import type { CardComponent } from "@sdui/schema";
import React from "react";

/**
 * Card Component - Web Version
 */
export const Card: React.FC<CardComponent["props"]> = ({
  title,
  description,
  imageUrl,
  className = "",
  footer,
}) => {
  return (
    <div className={`card-component ${className}`}>
      {imageUrl && (
        <div className="card-image">
          <img src={imageUrl} alt={title} />
        </div>
      )}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        {description && <p className="card-description">{description}</p>}
      </div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};
