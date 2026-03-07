"use client";

import { useEffect, useState } from "react";
import { ProductCard, Breadcrumbs, Button } from "@/app/components/UI";
import { FloatingContactButtons } from "@/app/components/ContactButtons";
import { Footer } from "@/app/components";
import { Filter, X } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "birthday", label: "Birthday" },
  { value: "anniversary", label: "Anniversary" },
  { value: "baby-shower", label: "Baby Shower" },
  { value: "proposal", label: "Proposal" },
  { value: "corporate", label: "Corporate" },
];

const SORT_OPTIONS = [
  { value: "popular", label: "Most Popular" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function ProductsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          ...(category && { category }),
          sort: sortBy,
          limit: "12",
        });

        const res = await fetch(`/api/products?${params}`);
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : data.products || []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, sortBy]);

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="bg-background-light py-md px-md sm:px-lg md:px-xl">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
          />
        </div>
      </div>

      {/* Header */}
      <section className="py-lg px-md sm:px-lg md:px-xl border-b">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-text-dark mb-md">
            Decoration Packages
          </h1>
          <p className="text-lg text-text-gray">
            Browse our complete collection of event decoration packages
          </p>
        </div>
      </section>

      <div className="py-3xl px-md sm:px-lg md:px-xl">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-xl">
            {/* Sidebar - Filters */}
            <div
              className={`${
                mobileFilterOpen ? "block" : "hidden"
              } lg:block lg:col-span-1`}
            >
              <div className="bg-background-light rounded-lg p-lg sticky top-md">
                {mobileFilterOpen && (
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="mb-lg text-text-dark hover:text-primary-600 lg:hidden"
                  >
                    <X size={24} />
                  </button>
                )}

                <h2 className="font-bold text-lg text-text-dark mb-lg flex items-center gap-md">
                  <Filter size={20} />
                  Filters
                </h2>

                {/* Category Filter */}
                <div className="mb-lg">
                  <h3 className="font-semibold text-text-dark mb-md">
                    Category
                  </h3>
                  <div className="space-y-sm">
                    {CATEGORIES.map((cat) => (
                      <label
                        key={cat.value}
                        className="flex items-center gap-sm cursor-pointer p-sm rounded hover:bg-white transition"
                      >
                        <input
                          type="radio"
                          name="category"
                          checked={category === cat.value}
                          onChange={() => {
                            setCategory(cat.value);
                            setMobileFilterOpen(false);
                          }}
                          className="w-4 h-4"
                        />
                        <span className="text-text-gray font-medium">
                          {cat.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Sort Filter */}
                <div className="border-t pt-lg">
                  <h3 className="font-semibold text-text-dark mb-md">
                    Sort By
                  </h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-md py-sm border border-neutral-200 rounded-lg text-text-dark focus:ring-2 focus:ring-primary-600 outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Filter Toggle Button (Mobile) */}
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden mb-lg px-md py-sm bg-primary-600 text-white rounded-lg font-semibold flex items-center gap-md w-full justify-center"
              >
                <Filter size={18} />
                {mobileFilterOpen ? "Hide Filters" : "Show Filters"}
              </button>

              {/* Products Grid */}
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-80 bg-neutral-200 rounded-lg animate-pulse"
                    />
                  ))}
                </div>
              ) : products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
                  {products.map((product) => {
                    const discount = product.originalPrice
                      ? Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100,
                        )
                      : 0;

                    return (
                      <Link key={product.id} href={`/products/${product.slug}`}>
                        <ProductCard
                          title={product.title}
                          image={product.thumbnail}
                          price={product.price}
                          originalPrice={product.originalPrice}
                          rating={product.rating}
                          reviews={product.ratingCount}
                          variant="default"
                          discount={discount}
                        />
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-3xl">
                  <p className="text-lg text-text-gray mb-lg">
                    No products found in this category
                  </p>
                  <Button
                    onClick={() => setCategory("")}
                    variant="primary"
                    size="lg"
                  >
                    View All Products
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <FloatingContactButtons />
      <Footer />
    </main>
  );
}
