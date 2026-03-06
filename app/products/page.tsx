"use client";

import { useEffect, useState } from "react";
import { PackageCard } from "@/app/components";
import { Filter, Grid, List } from "lucide-react";

const CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "birthday", label: "🎂 Birthday" },
  { value: "anniversary", label: "💑 Anniversary" },
  { value: "baby-shower", label: "👶 Baby Shower" },
  { value: "proposal", label: "💍 Proposal" },
  { value: "romantic", label: "🌹 Romantic" },
  { value: "corporate", label: "🏢 Corporate" },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    fetchProducts();
  }, [category, page]);

  async function fetchProducts() {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        ...(category && { category }),
        page: page.toString(),
        limit: "12",
      });

      const res = await fetch(`/api/products?${params}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(data.products);
        setTotalPages(data.pagination.pages);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Event Decoration Packages
          </h1>
          <p className="text-gray-600">
            Browse our collection of stunning decoration packages
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center gap-2 mb-4">
                <Filter size={20} className="text-brand-primary" />
                <h2 className="font-bold text-lg text-gray-900">Filters</h2>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
                <div className="space-y-2">
                  {CATEGORIES.map((cat) => (
                    <label
                      key={cat.value}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={category === cat.value}
                        onChange={() => {
                          setCategory(category === cat.value ? "" : cat.value);
                          setPage(1);
                        }}
                        className="w-4 h-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
                      />
                      <span className="text-gray-700">{cat.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* View Mode Toggle */}
              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-900 mb-3">View</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`flex-1 p-2 rounded border-2 transition ${
                      viewMode === "grid"
                        ? "border-brand-primary text-brand-primary"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    <Grid size={20} className="mx-auto" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`flex-1 p-2 rounded border-2 transition ${
                      viewMode === "list"
                        ? "border-brand-primary text-brand-primary"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    <List size={20} className="mx-auto" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center h-96">
                <div className="text-xl text-gray-500">Loading products...</div>
              </div>
            )}

            {/* Products Grid */}
            {!loading && products.length > 0 && (
              <>
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                      : "space-y-4"
                  }
                >
                  {products.map((product) => (
                    <PackageCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setPage(i + 1)}
                        className={`w-10 h-10 rounded-lg border transition ${
                          page === i + 1
                            ? "bg-brand-primary text-white border-brand-primary"
                            : "border-gray-300 hover:border-gray-400"
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Empty State */}
            {!loading && products.length === 0 && (
              <div className="text-center py-12">
                <div className="text-xl text-gray-600 mb-4">
                  No products found
                </div>
                <button
                  onClick={() => {
                    setCategory("");
                    setPage(1);
                  }}
                  className="text-brand-primary font-semibold hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
