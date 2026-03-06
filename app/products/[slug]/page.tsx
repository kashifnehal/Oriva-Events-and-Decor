"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Calendar, Clock, Heart, Share2 } from "lucide-react";
import { useCartHook } from "@/app/hooks/useCart";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCartHook();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("morning");
  const [city, setCity] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  async function fetchProduct() {
    try {
      const res = await fetch(`/api/products/${slug}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-500">Product not found</div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleBooking = () => {
    if (!selectedDate || !city) {
      alert("Please select date and city");
      return;
    }
    localStorage.setItem(
      "bookingData",
      JSON.stringify({
        productId: product.id,
        productTitle: product.title,
        eventDate: selectedDate,
        timeSlot: selectedTime,
        city,
        price: product.price,
      }),
    );
    window.location.href = "/checkout";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 text-sm text-gray-600">
        <Link href="/" className="hover:text-brand-primary">
          Home
        </Link>
        {" / "}
        <Link href="/products" className="hover:text-brand-primary">
          Products
        </Link>
        {" / "}
        <span>{product.title}</span>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image Section */}
          <div>
            {product.images && product.images.length > 0 ? (
              <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-gray-200 mb-4">
                <Image
                  src={product.images[0]}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-full aspect-square rounded-lg bg-gray-200 flex items-center justify-center mb-4">
                <span className="text-gray-400">No image available</span>
              </div>
            )}

            {/* Thumbnail Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.slice(0, 4).map((img: string, idx: number) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-lg overflow-hidden bg-gray-200 cursor-pointer hover:opacity-80"
                  >
                    <Image
                      src={img}
                      alt={`${product.title}-${idx}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div>
            {/* Badge */}
            <div className="inline-block bg-brand-secondary text-brand-primary px-3 py-1 rounded-full text-sm font-semibold mb-4">
              {product.category}
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.round(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>
              <span className="text-gray-600">
                ({product.ratingCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-brand-primary">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <span className="text-lg font-semibold text-green-600">
                      {discount}% off
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6">{product.description}</p>

            {/* Package Details */}
            {product.maxGuests && (
              <div className="mb-6 p-4 bg-pink-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Package Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                  {product.maxGuests && (
                    <div>👥 Up to {product.maxGuests} guests</div>
                  )}
                  {product.duration && <div>⏱️ {product.duration}</div>}
                </div>
              </div>
            )}

            {/* Inclusions */}
            {product.inclusions && product.inclusions.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {product.inclusions.map((item: string, idx: number) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <span className="text-brand-primary">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Booking Form */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-4">
                Select Booking Details
              </h3>

              <div className="space-y-4 mb-6">
                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                  >
                    <option value="morning">Morning (6 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 6 PM)</option>
                    <option value="evening">Evening (6 PM - 10 PM)</option>
                    <option value="night">Night (10 PM - 2 AM)</option>
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleBooking}
                  className="flex-1 bg-brand-primary hover:bg-brand-dark text-white font-semibold py-3 rounded-lg transition"
                >
                  Book Now
                </button>
                <button className="p-3 border-2 border-gray-300 rounded-lg hover:border-brand-primary transition">
                  <Heart size={20} />
                </button>
                <button className="p-3 border-2 border-gray-300 rounded-lg hover:border-brand-primary transition">
                  <Share2 size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="mt-12 border-t pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Customer Reviews
            </h2>
            <div className="space-y-4">
              {product.reviews.map((review: any) => (
                <div key={review.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {review.user.name}
                      </p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
