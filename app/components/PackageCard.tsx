"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartHook } from "@/app/hooks/useCart";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { formatCurrency } from "@/app/utils/helpers";
import { IProduct } from "@/app/types";
import { useState } from "react";

interface PackageCardProps {
  product: IProduct;
  showQuickView?: boolean;
}

export default function PackageCard({
  product,
  showQuickView = true,
}: PackageCardProps) {
  const { addToCart } = useCartHook();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showCartNotification, setShowCartNotification] = useState(false);

  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      addToCart(product, 1);
      setShowCartNotification(true);
      setTimeout(() => setShowCartNotification(false), 2000);
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="group w-full h-full bg-white rounded-2xl overflow-hidden shadow-soft-md hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-2 card">
      {/* Image Container */}
      <div className="relative w-full h-48 md:h-56 bg-background-light overflow-hidden">
        {product.thumbnail && (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-4 right-4 bg-error-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            -{discountPercentage}%
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-semibold capitalize">
          {product.category}
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          {showQuickView && (
            <Link
              href={`/products/${product.slug}`}
              className="flex items-center justify-center w-12 h-12 bg-white text-text-dark rounded-full hover:bg-primary-600 hover:text-white transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0"
              aria-label="Quick view"
            >
              <Eye size={20} />
            </Link>
          )}
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-primary-600 rounded-full font-semibold hover:bg-primary-600 hover:text-white transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0 disabled:opacity-50"
          >
            <ShoppingCart size={18} />
            <span className="hidden sm:inline">
              {isAddingToCart ? "Adding..." : "Add to Cart"}
            </span>
          </button>
        </div>

        {/* Cart Notification */}
        {showCartNotification && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
            <div className="bg-white px-6 py-4 rounded-xl font-semibold text-center text-green-600 animate-slideUp">
              ✓ Added to cart!
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 h-48 md:h-56 flex flex-col justify-between">
        {/* Title */}
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-bold text-text-dark text-lg line-clamp-2 group-hover:text-primary-600 transition-colors duration-300">
              {product.title}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-text-light text-sm mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        {product.ratingCount > 0 && (
          <div className="flex items-center space-x-2 my-3">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.round(product.rating)
                      ? "fill-accent-400 text-accent-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-xs text-text-light">
              ({product.ratingCount} reviews)
            </span>
          </div>
        )}

        {/* Price Section */}
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary-600">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-text-light line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            {product.duration && (
              <span className="text-xs text-text-light mt-1 block">
                {product.duration}
              </span>
            )}
          </div>

          {/* Add to Cart Button (Mobile) */}
          <button
            onClick={handleAddToCart}
            disabled={isAddingToCart}
            className="sm:hidden p-3 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors duration-300 disabled:opacity-50"
            aria-label="Add to cart"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
