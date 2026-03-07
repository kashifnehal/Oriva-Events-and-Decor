"use client";

import React from "react";
import { Star } from "lucide-react";

interface RatingBadgeProps {
  rating: number;
  reviews?: number;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function RatingBadge({
  rating,
  reviews = 0,
  size = "md",
  showText = true,
}: RatingBadgeProps) {
  const sizeStyles = {
    sm: "text-xs gap-xs",
    md: "text-sm gap-sm",
    lg: "text-base gap-md",
  };

  const starSize = size === "sm" ? 12 : size === "md" ? 14 : 16;

  return (
    <div className={`flex items-center ${sizeStyles[size]}`}>
      <div className="flex items-center gap-xs">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={starSize}
            className={
              i < Math.round(rating)
                ? "fill-warning text-warning"
                : "text-neutral-300"
            }
          />
        ))}
      </div>
      {showText && (
        <span className="font-medium text-text-dark">
          {rating.toFixed(1)}
          {reviews > 0 && <span className="text-text-light"> ({reviews})</span>}
        </span>
      )}
    </div>
  );
}

interface DiscountBadgeProps {
  percentage?: number;
  label?: string;
  color?: "error" | "warning" | "success";
}

export function DiscountBadge({
  percentage,
  label,
  color = "error",
}: DiscountBadgeProps) {
  const colorStyles = {
    error: "bg-error text-white",
    warning: "bg-warning text-white",
    success: "bg-success text-white",
  };

  return (
    <div
      className={`${colorStyles[color]} px-sm py-xs rounded-md text-sm font-bold`}
    >
      {label || `${percentage}% OFF`}
    </div>
  );
}
