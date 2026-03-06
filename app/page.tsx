"use client";

import {
  Navbar,
  HeroSection,
  CategoryCard,
  PackageCard,
  Footer,
} from "@/app/components";
import { CATEGORIES } from "@/app/utils/helpers";
import { IProduct } from "@/app/types";
import { Zap, MapPin, Shield, Users } from "lucide-react";

// Mock data - Replace with actual API calls
const mockCategories = [
  {
    id: "birthday",
    name: "Birthday",
    slug: "birthday",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=400&fit=crop",
    count: 45,
    color: "#FF4D6D",
  },
  {
    id: "anniversary",
    name: "Anniversary",
    slug: "anniversary",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500&h=400&fit=crop",
    count: 32,
    color: "#FFD166",
  },
  {
    id: "baby-shower",
    name: "Baby Shower",
    slug: "baby-shower",
    image:
      "https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=500&h=400&fit=crop",
    count: 28,
    color: "#FFC2D1",
  },
  {
    id: "romantic",
    name: "Romantic Dinner",
    slug: "romantic",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=400&fit=crop",
    count: 25,
    color: "#FF6B88",
  },
  {
    id: "proposal",
    name: "Proposal Setup",
    slug: "proposal",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=400&fit=crop",
    count: 18,
    color: "#FF4D6D",
  },
  {
    id: "corporate",
    name: "Corporate Events",
    slug: "corporate",
    image:
      "https://images.unsplash.com/photo-1519167758993-ddc0987e08ac?w=500&h=400&fit=crop",
    count: 22,
    color: "#4A4A4A",
  },
];

const mockProducts: IProduct[] = [
  {
    id: "1",
    title: "Deluxe Birthday Surprise",
    slug: "deluxe-birthday-surprise",
    description: "Complete balloon and floral decoration setup",
    price: 5999,
    originalPrice: 7999,
    category: "birthday",
    images: [
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=400&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=400&fit=crop",
    maxGuests: 50,
    duration: "3 hours",
    inclusions: ["Balloons", "Banners", "Lighting", "Setup & Cleanup"],
    rating: 4.8,
    ratingCount: 124,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    title: "Romantic Room Decor",
    slug: "romantic-room-decor",
    description: "Intimate bedroom decoration for special nights",
    price: 3999,
    originalPrice: 4999,
    category: "romantic",
    images: [
      "https://images.unsplash.com/photo-1566518339863-a8761f6f47e5?w=500&h=400&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1566518339863-a8761f6f47e5?w=500&h=400&fit=crop",
    maxGuests: 2,
    duration: "2 hours",
    inclusions: ["Rose Petals", "Lights", "Candles", "Setup"],
    rating: 4.9,
    ratingCount: 89,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    title: "Baby Shower Theme Package",
    slug: "baby-shower-theme",
    description: "Colorful and joyful baby shower decoration",
    price: 4499,
    originalPrice: 5999,
    category: "baby-shower",
    images: [
      "https://images.unsplash.com/photo-1553066172-79fdf6a7e8d5?w=500&h=400&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1553066172-79fdf6a7e8d5?w=500&h=400&fit=crop",
    maxGuests: 75,
    duration: "4 hours",
    inclusions: ["Balloons", "Backdrop", "Props", "Lighting"],
    rating: 4.7,
    ratingCount: 102,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    title: "Anniversary Elegance",
    slug: "anniversary-elegance",
    description: "Sophisticated decoration for your special day",
    price: 6999,
    category: "anniversary",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=400&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=400&fit=crop",
    maxGuests: 100,
    duration: "5 hours",
    inclusions: [
      "Floral Arrangements",
      "Lighting",
      "Table Decor",
      "Photo Booth",
    ],
    rating: 4.8,
    ratingCount: 156,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "5",
    title: "Proposal Dream Setup",
    slug: "proposal-dream-setup",
    description: "Create the perfect moment for your proposal",
    price: 8999,
    originalPrice: 11999,
    category: "proposal",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=400&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=400&fit=crop",
    maxGuests: 50,
    duration: "3 hours",
    inclusions: ["Custom Setup", "Lighting", "Music System", "Photography"],
    rating: 4.9,
    ratingCount: 67,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "6",
    title: "Corporate Event Decor",
    slug: "corporate-event-decor",
    description: "Professional decoration for your corporate events",
    price: 9999,
    category: "corporate",
    images: [
      "https://images.unsplash.com/photo-1519167758993-ddc0987e08ac?w=500&h=400&fit=crop",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1519167758993-ddc0987e08ac?w=500&h=400&fit=crop",
    maxGuests: 200,
    duration: "6 hours",
    inclusions: ["Stage Setup", "Lighting", "Backdrop", "Coordination"],
    rating: 4.6,
    ratingCount: 78,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-dark mb-4">
              Choose Your Celebration
            </h2>
            <p className="text-lg text-text-gray max-w-2xl mx-auto">
              Browse through our collection of decoration packages for every
              special occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {mockCategories.map((category) => (
              <CategoryCard
                key={category.id}
                id={category.id}
                name={category.name}
                slug={category.slug}
                image={category.image}
                count={category.count}
                color={category.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages Section */}
      <section className="py-16 md:py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-dark mb-4">
              Featured Packages
            </h2>
            <p className="text-lg text-text-gray max-w-2xl mx-auto">
              Our most popular decoration packages loved by thousands of
              customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {mockProducts.map((product) => (
              <PackageCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-text-dark mb-4">
              How It Works
            </h2>
            <p className="text-lg text-text-gray max-w-2xl mx-auto">
              Simple process to book your perfect decoration setup
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                step: "1",
                title: "Browse",
                description: "Explore our wide range of decoration packages",
              },
              {
                icon: MapPin,
                step: "2",
                title: "Select",
                description: "Choose date, time, and your preferred location",
              },
              {
                icon: Shield,
                step: "3",
                title: "Book",
                description: "Complete secure payment and get confirmation",
              },
              {
                icon: Users,
                step: "4",
                title: "Enjoy",
                description:
                  "Our team decorates and you enjoy your celebration",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-background-light rounded-2xl p-8 text-center card"
              >
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full text-2xl font-bold">
                  {item.step}
                </div>
                <item.icon
                  className="mx-auto mb-4 text-primary-600"
                  size={32}
                />
                <h3 className="text-xl font-bold text-text-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-text-gray">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary-600 to-accent-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Make Your Event Special?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers who trust us with their
            celebrations
          </p>
          <a
            href="/categories"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Start Booking Now →
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
