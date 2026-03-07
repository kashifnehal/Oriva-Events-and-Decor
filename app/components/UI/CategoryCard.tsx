"use client";

import Image from "next/image";
import React from "react";

interface CategoryCardProps {
  id: string;
  title: string;
  image: string;
  itemCount?: number;
  variant?: "circular" | "rectangular";
  onClick?: () => void;
}

export function CategoryCard({
  title,
  image,
  itemCount,
  variant = "circular",
  onClick,
}: Omit<CategoryCardProps, "id">) {
  // Circular variant for homepage categories
  if (variant === "circular") {
    return (
      <div
        className="flex flex-col items-center gap-md cursor-pointer group"
        onClick={onClick}
      >
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-md group-hover:shadow-lg transition-all duration-300">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        </div>
        <div className="text-center">
          <h3 className="text-sm sm:text-base font-semibold text-text-dark line-clamp-2">
            {title}
          </h3>
          {itemCount && (
            <p className="text-xs text-text-gray mt-xs">{itemCount} items</p>
          )}
        </div>
      </div>
    );
  }

  // Rectangular variant for filter chips
  return (
    <div className="group cursor-pointer" onClick={onClick}>
      <div className="relative h-20 sm:h-24 rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-all">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-md">
          <div>
            <h3 className="text-white font-semibold text-sm">{title}</h3>
            {itemCount && (
              <p className="text-white/80 text-xs">{itemCount} items</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
