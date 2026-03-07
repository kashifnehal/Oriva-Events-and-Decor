"use client";

import Image from "next/image";
import { RatingBadge, DiscountBadge } from "./Badge";
import { PriceDisplay } from "./PriceDisplay";
import { Button } from "./Button";
import { ShoppingCart, Heart } from "lucide-react";
import React, { useState } from "react";

interface ProductCardProps {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  variant?: "default" | "compact" | "featured";
  onAddToCart?: () => void;
  onWishlist?: () => void;
  discount?: number;
}

export function ProductCard({
  title,
  image,
  price,
  originalPrice,
  rating = 0,
  reviews = 0,
  variant = "default",
  onAddToCart,
  discount,
}: Omit<ProductCardProps, "id" | "onWishlist">) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      await onAddToCart?.();
    } finally {
      setIsLoading(false);
    }
  };

  // Compact variant for sidebar/related products
  if (variant === "compact") {
    return (
      <div className="bg-white rounded-lg overflow-hidden hover:shadow-md transition-shadow">
        <div className="relative h-32 w-full overflow-hidden bg-neutral-100">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
          {discount && <DiscountBadge percentage={discount} />}
        </div>
        <div className="p-xs gap-xs">
          <h3 className="text-xs font-semibold line-clamp-2">{title}</h3>
          <PriceDisplay
            currentPrice={price}
            originalPrice={originalPrice}
            size="sm"
          />
          {rating > 0 && (
            <RatingBadge
              rating={rating}
              reviews={0}
              size="sm"
              showText={false}
            />
          )}
        </div>
      </div>
    );
  }

  // Featured variant for hero section
  if (variant === "featured") {
    return (
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full">
        <div className="relative h-64 w-full overflow-hidden bg-neutral-100">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover hover:scale-110 transition-transform duration-300"
          />
          {discount && (
            <div className="absolute top-md right-md">
              <DiscountBadge percentage={discount} />
            </div>
          )}
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-md left-md bg-white rounded-full p-sm hover:bg-neutral-50 transition-colors"
          >
            <Heart
              size={20}
              className={
                isFavorite ? "fill-error text-error" : "text-neutral-400"
              }
            />
          </button>
        </div>
        <div className="p-lg space-y-md">
          <div>
            <h3 className="text-lg font-bold text-text-dark mb-sm">{title}</h3>
            {rating > 0 && (
              <RatingBadge rating={rating} reviews={reviews} size="md" />
            )}
          </div>
          <PriceDisplay
            currentPrice={price}
            originalPrice={originalPrice}
            size="md"
          />
          <span className="text-xs text-text-gray">
            Inclusive of all charges
          </span>
          <Button
            variant="secondary"
            size="md"
            fullWidth
            isLoading={isLoading}
            onClick={handleAddToCart}
            icon={<ShoppingCart size={18} />}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    );
  }

  // Default variant - standard product card
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className="relative h-48 w-full overflow-hidden bg-neutral-100 group">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount && (
          <div className="absolute top-sm right-sm">
            <DiscountBadge percentage={discount} />
          </div>
        )}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-sm left-sm bg-white rounded-full p-xs hover:bg-neutral-50 transition-colors opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart
            size={18}
            className={
              isFavorite ? "fill-error text-error" : "text-neutral-400"
            }
          />
        </button>
      </div>
      <div className="p-md flex-1 flex flex-col gap-md">
        <div>
          <h3 className="text-base font-bold text-text-dark mb-xs line-clamp-2">
            {title}
          </h3>
          {rating > 0 && (
            <RatingBadge rating={rating} reviews={reviews} size="sm" />
          )}
        </div>
        <div className="mt-auto">
          <PriceDisplay
            currentPrice={price}
            originalPrice={originalPrice}
            size="md"
          />
          <p className="text-xs text-text-gray mt-xs">
            Inclusive of all charges
          </p>
        </div>
        <Button
          variant="primary"
          size="sm"
          fullWidth
          isLoading={isLoading}
          onClick={handleAddToCart}
          icon={<ShoppingCart size={16} />}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
