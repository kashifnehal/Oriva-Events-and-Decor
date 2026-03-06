"use client";

import Link from "next/link";
import { CategoryCard } from "@/app/components";

const CATEGORIES = [
  {
    id: "birthday",
    name: "Birthday",
    slug: "birthday",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=400&fit=crop",
    count: 45,
    description: "Celebrate with colorful balloons, banners, and fun decorations",
  },
  {
    id: "anniversary",
    name: "Anniversary",
    slug: "anniversary",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500&h=400&fit=crop",
    count: 32,
    description: "Romantic setups with flowers, candles, and elegant themes",
  },
  {
    id: "baby-shower",
    name: "Baby Shower",
    slug: "baby-shower",
    image:
      "https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=500&h=400&fit=crop",
    count: 28,
    description: "Soft pastels and playful decorations for the mom-to-be",
  },
  {
    id: "romantic",
    name: "Romantic Dinner",
    slug: "romantic",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=400&fit=crop",
    count: 25,
    description: "Intimate ambiance with mood lighting and floral arrangements",
  },
  {
    id: "proposal",
    name: "Proposal Setup",
    slug: "proposal",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=400&fit=crop",
    count: 18,
    description: "Make the moment magical with custom proposal decorations",
  },
  {
    id: "corporate",
    name: "Corporate Events",
    slug: "corporate",
    image:
      "https://images.unsplash.com/photo-1519167758993-ddc0987e08ac?w=500&h=400&fit=crop",
    count: 22,
    description: "Professional setups for conferences, launches, and parties",
  },
];

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Event Categories
          </h1>
          <p className="text-gray-600 text-lg">
            Choose the perfect category for your special event
          </p>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                {/* Image */}
                <div className="h-64 overflow-hidden bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {category.name}
                  </h2>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-gray-500">
                      {category.count} packages
                    </span>
                    <span className="text-brand-primary font-bold group-hover:gap-2 flex items-center gap-1 transition-all">
                      Explore →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-brand-primary to-pink-500 text-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="mb-6 text-lg opacity-90">
            Try our custom decoration service for personalized event planning
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
