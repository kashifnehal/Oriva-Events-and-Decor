"use client";

import { useState } from "react";
import { X } from "lucide-react";

const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Colorful Birthday Surprise",
    category: "birthday",
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Romantic Evening",
    category: "romantic",
    image:
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Baby Shower Decoration",
    category: "baby-shower",
    image:
      "https://images.unsplash.com/photo-1615895707202-81bed4ce52fe?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Proposal Setup",
    category: "proposal",
    image:
      "https://images.unsplash.com/photo-1519224537171-18a0872b8715?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Corporate Event",
    category: "corporate",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Anniversary Celebration",
    category: "anniversary",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&h=400&fit=crop",
  },
  {
    id: 7,
    title: "Birthday DJ Setup",
    category: "birthday",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=600&h=400&fit=crop",
  },
  {
    id: 8,
    title: "Wedding Venue Decor",
    category: "romantic",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&h=400&fit=crop",
  },
];

const CATEGORIES = [
  { value: "", label: "All" },
  { value: "birthday", label: "Birthday" },
  { value: "anniversary", label: "Anniversary" },
  { value: "romantic", label: "Romantic" },
  { value: "proposal", label: "Proposal" },
  { value: "corporate", label: "Corporate" },
  { value: "baby-shower", label: "Baby Shower" },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedImage, setSelectedImage] = useState<
    (typeof GALLERY_IMAGES)[0] | null
  >(null);

  const filteredImages = selectedCategory
    ? GALLERY_IMAGES.filter((img) => img.category === selectedCategory)
    : GALLERY_IMAGES;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Our Gallery</h1>
          <p className="text-gray-600 text-lg">
            Explore our past decoration projects and find inspiration
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {CATEGORIES.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === category.value
                  ? "bg-brand-primary text-white"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:border-brand-primary"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="cursor-pointer group overflow-hidden rounded-lg bg-gray-100 aspect-square hover:shadow-xl transition-shadow"
            >
              <div
                className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundImage: `url(${image.image})` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-4">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform">
                  <p className="text-white font-semibold text-sm">
                    {image.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No images found in this category
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <X size={32} />
            </button>
            <div
              className="w-full h-96 rounded-lg bg-cover bg-center"
              style={{ backgroundImage: `url(${selectedImage.image})` }}
            />
            <div className="mt-4 text-white">
              <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
              <p className="text-gray-300 capitalize">
                Category: {selectedImage.category}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
