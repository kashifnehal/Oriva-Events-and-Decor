"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FloatingContactButtons } from "@/app/components/ContactButtons";
import { Footer } from "@/app/components";
import Image from "next/image";
import { Star } from "lucide-react";

// Categories for the home page
const categories = [
  {
    id: "1",
    name: "Birthday Decoration",
    slug: "balloon-decoration",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=500&h=500&fit=crop&crop=faces",
  },
  {
    id: "2",
    name: "Kids Decoration",
    slug: "kids-special",
    image:
      "https://images.unsplash.com/photo-1543269863-cbf427effbad?w=500&h=500&fit=crop&crop=faces",
  },
  {
    id: "3",
    name: "Newborn Welcome",
    slug: "baby-shower",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop&crop=faces",
  },
  {
    id: "4",
    name: "Anniversary Decoration",
    slug: "anniversary",
    image:
      "https://images.unsplash.com/photo-1519167631667-23d08fbb4ee5?w=500&h=500&fit=crop&crop=faces",
  },
  {
    id: "5",
    name: "Baby Shower",
    slug: "baby-welcome",
    image:
      "https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=500&h=500&fit=crop&crop=faces",
  },
  {
    id: "6",
    name: "First Night",
    slug: "wedding",
    image:
      "https://images.unsplash.com/photo-1519225421-b151762b76ee?w=500&h=500&fit=crop&crop=faces",
  },
];

interface Product {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  price: number;
  originalPrice?: number;
  rating: number;
  ratingCount: number;
  category: string;
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          const productsArray = Array.isArray(data)
            ? data
            : data.products || [];
          setProducts(productsArray.slice(0, 8));
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-white">
      {/* Top Categories Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-600 mb-2">
              Top Balloon Decoration Categories
            </h2>
            <p className="text-base sm:text-lg text-neutral-600">
              Trusted Decorators for All Events
            </p>
          </div>

          {/* Category Cards Grid - Circular */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="text-center group"
              >
                {/* Circular Image Container */}
                <div className="relative mb-3 overflow-hidden rounded-full border-4 border-primary-100 shadow-lg hover:shadow-xl transition-all duration-300 aspect-square">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                {/* Category Name */}
                <h3 className="text-sm sm:text-base font-bold text-neutral-800 group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-900">
              Birthday Balloon Decoration
            </h2>
            <Link
              href="/categories/balloon-decoration"
              className="inline-flex items-center text-secondary-600 font-semibold hover:text-secondary-700 transition-colors w-fit"
            >
              View All
              <span className="ml-2">→</span>
            </Link>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg shadow animate-pulse h-80"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((product) => {
                const discount = product.originalPrice
                  ? Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100,
                    )
                  : 0;

                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300"
                  >
                    {/* Image Container */}
                    <div className="relative h-56 overflow-hidden bg-neutral-200">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {discount > 0 && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {discount}% OFF
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      {/* Title */}
                      <h3 className="text-base font-semibold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-600">
                        {product.title}
                      </h3>

                      {/* Price */}
                      <div className="mb-3 flex items-baseline gap-2">
                        <span className="text-lg font-bold text-secondary-600">
                          ₹{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-neutral-500 line-through">
                            ₹{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold text-neutral-900">
                            {product.rating.toFixed(1)}
                          </span>
                        </div>
                        <span className="text-xs text-neutral-500">
                          ({product.ratingCount.toLocaleString()})
                        </span>
                      </div>

                      {/* Inclusive Text */}
                      <p className="text-xs text-neutral-600">
                        Inclusive of all charges
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Floating Contact Buttons */}
      <FloatingContactButtons />

      <Footer />
    </main>
  );
}
