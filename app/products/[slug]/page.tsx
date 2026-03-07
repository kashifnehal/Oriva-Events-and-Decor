"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumbs,
  Button,
  RatingBadge,
  PriceDisplay,
  ProductCard,
} from "@/app/components/UI";
import { Heart, MessageCircle, ShoppingCart } from "lucide-react";
import { FloatingContactButtons } from "@/app/components/ContactButtons";
import { Footer } from "@/app/components";

interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string;
  thumbnail: string;
  rating: number;
  ratingCount: number;
  category: string;
  colors?: string;
  includedItems?: string;
  faqs?: string;
  deliveryInfo?: string;
  careInfo?: string;
}

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=%2B919658253437&text=Hi%2C+I+have+a+query.&type=phone_number&app_absent=0";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);

          // Handle images - could be array, JSON string, or plain string URL
          let images: string[] = [];
          try {
            if (Array.isArray(data.images)) {
              images = data.images;
            } else if (typeof data.images === "string") {
              if (data.images.startsWith("[")) {
                images = JSON.parse(data.images);
              } else if (data.images.startsWith("http")) {
                images = [data.images];
              }
            }
          } catch (e) {
            images = data.thumbnail ? [data.thumbnail] : [];
          }
          setMainImage(images[0] || data.thumbnail || "");

          // Handle colors - same approach
          if (data.colors) {
            try {
              let colors: string[] = [];
              if (Array.isArray(data.colors)) {
                colors = data.colors;
              } else if (
                typeof data.colors === "string" &&
                data.colors.startsWith("[")
              ) {
                colors = JSON.parse(data.colors);
              }
              setSelectedColor(colors[0] || "");
            } catch (e) {
              setSelectedColor("");
            }
          }

          // Fetch related products from same category
          const allProducts = await fetch("/api/products");
          if (allProducts.ok) {
            const allData = await allProducts.json();
            const products = Array.isArray(allData)
              ? allData
              : allData.products || [];
            const related = products.filter(
              (p: any) => p.category === data.category && p.slug !== slug,
            );
            setRelatedProducts(related.slice(0, 4));
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl text-neutral-500">Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-dark mb-md">
            Product Not Found
          </h1>
          <Link href="/products">
            <Button variant="primary" size="lg">
              Back to Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = JSON.parse(product.images || "[]");
  const colors = product.colors ? JSON.parse(product.colors) : [];
  const includedItems = product.includedItems
    ? JSON.parse(product.includedItems)
    : [];
  const faqs = product.faqs ? JSON.parse(product.faqs) : [];
  const deliveryInfo = product.deliveryInfo
    ? JSON.parse(product.deliveryInfo)
    : {};
  const careInfo = product.careInfo ? JSON.parse(product.careInfo) : {};
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="bg-background-light py-md px-md sm:px-lg md:px-xl">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: product?.title || "Product" }]} />
        </div>
      </div>

      {/* Product Details Section */}
      <section className="py-3xl px-md sm:px-lg md:px-xl">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3xl">
            {/* Image Gallery */}
            <div className="space-y-lg">
              <div className="relative h-96 sm:h-[500px] w-full rounded-xl overflow-hidden bg-neutral-100">
                <Image
                  src={mainImage}
                  alt={product.title}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                  priority
                />
                {discount > 0 && (
                  <div className="absolute top-lg right-lg bg-error text-white px-md py-sm rounded-lg font-bold">
                    {discount}% OFF
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-md">
                  {images.slice(0, 4).map((img: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setMainImage(img)}
                      className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        mainImage === img
                          ? "border-primary-600"
                          : "border-neutral-200"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Product view ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-lg">
              {/* Title & Rating */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-text-dark mb-md">
                  {product.title}
                </h1>
                <div className="flex items-center gap-lg">
                  <RatingBadge
                    rating={product.rating}
                    reviews={product.ratingCount}
                    size="lg"
                  />
                  <span className="text-text-gray">
                    ({product.ratingCount} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="space-y-sm">
                <PriceDisplay
                  currentPrice={product.price}
                  originalPrice={product.originalPrice}
                  size="lg"
                />
                <p className="text-sm text-success font-semibold">
                  ✓ Inclusive of all charges
                </p>
              </div>

              {/* Color Selection */}
              {colors.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-md">
                    Available Colors
                  </label>
                  <div className="flex flex-wrap gap-md">
                    {colors.map((color: string) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-lg py-md rounded-lg font-medium transition-all ${
                          selectedColor === color
                            ? "bg-primary-600 text-white"
                            : "bg-neutral-100 text-text-dark hover:bg-neutral-200"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold text-text-dark mb-md">
                  Quantity
                </label>
                <div className="flex items-center gap-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-md py-sm border-2 border-neutral-200 rounded-lg hover:border-primary-600"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-md py-sm border-2 border-neutral-200 rounded-lg hover:border-primary-600"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-md pt-md">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full bg-accent-500 hover:bg-accent-600 text-white"
                  >
                    <MessageCircle size={20} />
                    WhatsApp
                  </Button>
                </a>
                <Button variant="primary" size="lg" className="w-full">
                  <ShoppingCart size={20} />
                  Add to Cart
                </Button>
              </div>

              {/* Wishlist */}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`w-full py-md rounded-lg font-semibold transition-all flex items-center justify-center gap-md ${
                  isFavorite
                    ? "bg-error/10 text-error"
                    : "bg-neutral-100 text-text-dark hover:bg-neutral-200"
                }`}
              >
                <Heart size={20} className={isFavorite ? "fill-current" : ""} />
                {isFavorite ? "Added to Wishlist" : "Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Package Inclusions */}
      {includedItems.length > 0 && (
        <section className="bg-neutral-50 py-3xl px-md sm:px-lg md:px-xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-text-dark mb-lg">
              What's Included
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              {includedItems.map((item: any, index: number) => (
                <div
                  key={index}
                  className="bg-white p-md rounded-lg border border-neutral-200 flex items-start gap-md"
                >
                  <div className="text-2xl">✓</div>
                  <div>
                    <h4 className="font-semibold text-text-dark">
                      {item.item}
                    </h4>
                    <p className="text-sm text-text-gray">
                      Qty: {item.quantity} {item.unit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-3xl px-md sm:px-lg md:px-xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-text-dark mb-lg">
              Frequently Asked Questions
            </h2>
            <div className="space-y-md">
              {faqs.map((faq: any, index: number) => (
                <details
                  key={index}
                  className="bg-neutral-50 rounded-lg p-lg border border-neutral-200 cursor-pointer"
                >
                  <summary className="font-semibold text-text-dark hover:text-primary-600">
                    {faq.question}
                  </summary>
                  <p className="text-text-gray mt-md">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Delivery Info */}
      {Object.keys(deliveryInfo).length > 0 && (
        <section className="bg-neutral-50 py-3xl px-md sm:px-lg md:px-xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-text-dark mb-lg">
              Delivery Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              {Object.entries(deliveryInfo).map(
                ([key, value]: [string, any]) => (
                  <div
                    key={key}
                    className="bg-white p-lg rounded-lg border border-neutral-200"
                  >
                    <h4 className="font-semibold text-text-dark mb-sm">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </h4>
                    <p className="text-text-gray">{value}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>
      )}

      {/* Care Info */}
      {Object.keys(careInfo).length > 0 && (
        <section className="py-3xl px-md sm:px-lg md:px-xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-text-dark mb-lg">
              Care & Tips
            </h2>
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-lg space-y-md">
              {Object.entries(careInfo).map(([key, value]: [string, any]) => (
                <div key={key}>
                  <h4 className="font-semibold text-primary-900 mb-xs">
                    💡 {key.replace(/([A-Z])/g, " $1").trim()}
                  </h4>
                  <p className="text-primary-800">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-neutral-50 py-3xl px-md sm:px-lg md:px-xl">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-text-dark mb-lg">
              Similar Items
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
              {relatedProducts.map((relatedProduct) => {
                const discount = relatedProduct.originalPrice
                  ? Math.round(
                      ((relatedProduct.originalPrice - relatedProduct.price) /
                        relatedProduct.originalPrice) *
                        100,
                    )
                  : 0;

                return (
                  <Link
                    key={relatedProduct.id}
                    href={`/products/${relatedProduct.slug}`}
                  >
                    <ProductCard
                      title={relatedProduct.title}
                      image={relatedProduct.thumbnail}
                      price={relatedProduct.price}
                      originalPrice={relatedProduct.originalPrice}
                      rating={relatedProduct.rating}
                      reviews={relatedProduct.ratingCount}
                      variant="default"
                      discount={discount}
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FloatingContactButtons />
      <Footer />
    </main>
  );
}
