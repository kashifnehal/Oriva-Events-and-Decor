"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCartHook } from "@/app/hooks/useCart";
import { useState } from "react";
import { SearchModal } from "./SearchModal";
import {
  Menu,
  X,
  ShoppingCart,
  User,
  LogOut,
  LogIn,
  MapPin,
  Search,
  ArrowRight,
} from "lucide-react";

const CATEGORIES = [
  { name: "Balloon Decoration", slug: "balloon-decoration" },
  { name: "Anniversary", slug: "anniversary" },
  { name: "Baby Shower", slug: "baby-shower" },
  { name: "Baby Welcome", slug: "baby-welcome" },
  { name: "Kids Special", slug: "kids-special" },
  { name: "Other Decorations", slug: "other-decorations" },
  { name: "Wedding", slug: "wedding" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const { totalItems } = useCartHook();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Select City");
  const [searchQuery, setSearchQuery] = useState("");

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row */}
          <div className="flex justify-between items-center h-16 gap-6">
            {/* Logo - Purple */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <span className="text-2xl font-bold text-primary-600">
                𝓣eventzz
              </span>
              <span className="text-xs font-medium text-neutral-600">
                Your 1st choice
              </span>
            </Link>

            {/* Center: Select City + Search - Hidden on mobile */}
            <div className="hidden lg:flex items-center gap-4 flex-1 ml-8">
              {/* Select City */}
              <div className="flex items-center gap-2 bg-neutral-100 px-4 py-2 rounded-lg border border-neutral-300 whitespace-nowrap">
                <MapPin className="w-5 h-5 text-neutral-600" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-sm font-medium text-neutral-700 outline-none cursor-pointer"
                >
                  <option>Select City</option>
                  <option>Mumbai</option>
                  <option>Delhi</option>
                  <option>Bangalore</option>
                  <option>Hyderabad</option>
                </select>
              </div>

              {/* Search Bar */}
              <div
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-3 bg-neutral-100 px-4 py-2 rounded-lg border border-neutral-300 flex-1 cursor-pointer hover:border-primary-600 transition-colors"
              >
                <Search className="w-5 h-5 text-neutral-600" />
                <input
                  type="text"
                  placeholder='Search "Birthday"'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  className="bg-transparent text-sm outline-none w-full text-neutral-700 placeholder-neutral-500"
                />
              </div>
            </div>

            {/* Right Section: Cart & Signup */}
            <div className="flex items-center gap-4">
              {/* Cart Icon */}
              <Link
                href="/cart"
                className="relative hidden lg:flex items-center justify-center"
              >
                <ShoppingCart className="w-6 h-6 text-neutral-700 hover:text-primary-600 transition-colors" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-secondary-500 rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Signup Button */}
              {!session && (
                <Link
                  href="/login"
                  className="hidden lg:flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700"
                >
                  Signup
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              {/* Account / Logout */}
              {session && (
                <button
                  onClick={() => signOut()}
                  className="hidden lg:flex items-center gap-2 text-neutral-700 font-medium hover:text-primary-600"
                >
                  <User className="w-4 h-4" />
                  Account
                </button>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={toggleMenu}
                className="lg:hidden p-2 text-neutral-700"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Category Navigation Row */}
          <div className="hidden lg:flex items-center gap-8 h-14 border-t border-neutral-200">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors whitespace-nowrap"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-neutral-50 px-4 py-4 space-y-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="block text-sm font-medium text-neutral-700 hover:text-primary-600"
              >
                {category.name}
              </Link>
            ))}
            <Link
              href="/cart"
              className="flex items-center gap-2 text-sm font-medium text-neutral-700 hover:text-primary-600"
            >
              <ShoppingCart className="w-4 h-4" />
              Cart {totalItems > 0 && `(${totalItems})`}
            </Link>
          </div>
        )}
      </nav>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
