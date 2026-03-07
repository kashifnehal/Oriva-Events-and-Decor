"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FloatingContactButtons } from "@/app/components/ContactButtons";
import { Footer } from "@/app/components";
import { Star, ChevronRight } from "lucide-react";

const CATEGORY_IMAGES: Record<string, string> = {
  "balloon-decoration":
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop",
  anniversary:
    "https://images.unsplash.com/photo-1519167631667-23d08fbb4ee5?w=300&h=300&fit=crop",
  "baby-shower":
    "https://images.unsplash.com/photo-1559027615-cd2628902d4a?w=300&h=300&fit=crop",
  "baby-welcome":
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=300&h=300&fit=crop",
  "kids-special":
    "https://images.unsplash.com/photo-1543269863-cbf427effbad?w=300&h=300&fit=crop",
  "other-decorations":
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop",
  wedding:
    "https://images.unsplash.com/photo-1519225421-b151762b76ee?w=300&h=300&fit=crop",
};

const ALL_CATEGORIES = [
  { id: "1", name: "Balloon Decoration", slug: "balloon-decoration" },
  { id: "2", name: "Anniversary", slug: "anniversary" },
  { id: "3", name: "Baby Shower", slug: "baby-shower" },
  { id: "4", name: "Baby Welcome", slug: "baby-welcome" },
  { id: "5", name: "Kids Special", slug: "kids-special" },
  { id: "6", name: "Other Decorations", slug: "other-decorations" },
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

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState(slug);
  const [loading, setLoading] = useState(true);

  const getCategoryName = (categorySlug: string) => {
    const category = ALL_CATEGORIES.find((c) => c.slug === categorySlug);
    return category?.name || categorySlug.replace(/-/g, " ");
  };

  const categoryName = getCategoryName(slug);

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
          setProducts(productsArray);

          const filtered = productsArray.filter(
            (p: Product) =>
              p.category === activeCategory || p.category === slug,
          );
          setFilteredProducts(filtered.length > 0 ? filtered : productsArray);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug, activeCategory]);

  const handleCategoryChange = (newCategory: string) => {
    setActiveCategory(newCategory);
    const filtered = products.filter(
      (p: Product) => p.category === newCategory || p.category === slug,
    );
    setFilteredProducts(filtered.length > 0 ? filtered : products);
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm text-neutral-600">
        <Link href="/" className="hover:text-primary-600">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-neutral-900 font-medium">{categoryName}</span>
      </nav>

      {/* Main Content */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Category Header */}
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-2">
              {categoryName}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600">
              Showing {filteredProducts.length} products
            </p>
          </div>

          {/* Top Categories Filter Section */}
          <div className="mb-10">
            <h3 className="text-sm uppercase tracking-wider font-semibold text-neutral-800 mb-4">
              Top Categories
            </h3>

            {/* Category Filter Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {ALL_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.slug)}
                  className={`relative group rounded-lg overflow-hidden transition-all duration-300 aspect-square ${
                    activeCategory === category.slug
                      ? "ring-3 ring-primary-600 scale-105"
                      : "hover:scale-105"
                  }`}
                >
                  {/* Image */}
                  <img
                    src={
                      CATEGORY_IMAGES[category.slug] ||
                      CATEGORY_IMAGES["balloon-decoration"]
                    }
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-2">
                    <p className="text-white text-xs sm:text-sm font-bold text-center">
                      {category.name}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Rating Bar */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 py-4 sm:py-5 border-b border-neutral-200 mb-8">
            <div className="flex items-center gap-2 text-sm sm:text-base">
              <span className="font-bold text-neutral-900">4.7</span>
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-neutral-600">| 134,340 reviews</span>
            </div>
            <button className="inline-flex items-center gap-2 text-primary-600 font-medium text-sm hover:text-primary-700">
              Sort by Popularity ↓
            </button>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-neutral-200 rounded-lg shadow animate-pulse h-80"
                />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => {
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
                      <h3 className="text-base font-semibold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-600">
                        {product.title}
                      </h3>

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

                      <p className="text-xs text-neutral-600">
                        Inclusive of all charges
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-neutral-600 mb-6">
                No products found in this category
              </p>
              <Link
                href="/"
                className="text-primary-600 font-medium hover:text-primary-700"
              >
                Back to home →
              </Link>
            </div>
          )}
        </div>
      </section>

      <FloatingContactButtons />
      <Footer />
    </main>
  );
}
