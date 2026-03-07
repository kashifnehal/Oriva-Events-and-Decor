"use client";

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  variant?: "default" | "flat" | "elevated";
}

export function Card({
  children,
  className = "",
  noPadding = false,
  variant = "default",
}: CardProps) {
  const variantStyles = {
    default: "bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow",
    flat: "bg-neutral-50 rounded-lg",
    elevated: "bg-white rounded-xl shadow-lg",
  };

  return (
    <div
      className={`
        ${variantStyles[variant]}
        ${!noPadding ? "p-md" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
