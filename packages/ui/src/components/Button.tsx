import type { ButtonComponent } from "@sdui/schema";
import React from "react";
import clsx from "clsx";

/**
 * Button Component - Web Version
 */
export const Button: React.FC<ButtonComponent["props"]> = ({
  label,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
}) => {
  const baseClasses = "btn transition-colors duration-200";
  const variantClasses = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
    outline: "border-2 border-blue-500 text-blue-500 hover:bg-blue-50",
    ghost: "text-blue-500 hover:bg-blue-50",
  };
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={clsx(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className,
        disabled && "opacity-50 cursor-not-allowed"
      )}
      disabled={disabled}
    >
      {label}
    </button>
  );
};
