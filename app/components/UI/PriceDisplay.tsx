"use client";

interface PriceDisplayProps {
  currentPrice: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
  currency?: string;
}

export function PriceDisplay({
  currentPrice,
  originalPrice,
  size = "md",
  currency = "₹",
}: PriceDisplayProps) {
  const sizeStyles = {
    sm: "text-sm gap-xs",
    md: "text-lg gap-md",
    lg: "text-2xl gap-md",
  };

  const discountPercentage = originalPrice
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : 0;

  return (
    <div className={`flex items-center ${sizeStyles[size]}`}>
      <span className="font-bold text-primary-600">
        {currency}
        {currentPrice.toLocaleString()}
      </span>
      {originalPrice && (
        <>
          <span className="text-neutral-400 line-through text-sm">
            {currency}
            {originalPrice.toLocaleString()}
          </span>
          <span className="text-success font-semibold text-sm">
            Save {discountPercentage}%
          </span>
        </>
      )}
    </div>
  );
}
