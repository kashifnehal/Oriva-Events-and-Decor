"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useCartHook } from "@/app/hooks/useCart";
import { useState } from "react";
import { Menu, X, ShoppingCart, User, LogOut, LogIn } from "lucide-react";
import { cn } from "@/app/utils/helpers";

export default function Navbar() {
  const { data: session } = useSession();
  const { totalItems } = useCartHook();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);

  const navLinks = [
    { href: "/categories", label: "Categories", icon: null },
    { href: "/gallery", label: "Gallery", icon: null },
    { href: "/about", label: "About", icon: null },
    { href: "/contact", label: "Contact", icon: null },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-soft-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 text-2xl font-bold text-primary-600"
          >
            <span>🎉</span>
            <span>EventDecor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-gray hover:text-primary-600 transition-colors font-medium text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 text-text-gray hover:text-primary-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-primary-600 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              {session ? (
                <button
                  onClick={toggleUserMenu}
                  className="p-2 text-text-gray hover:text-primary-600 transition-colors"
                >
                  <User size={24} />
                </button>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors font-medium text-sm"
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </Link>
              )}

              {/* User Dropdown Menu */}
              {session && isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-100">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="font-medium text-text-dark">
                      {session.user?.name}
                    </p>
                    <p className="text-sm text-text-light">
                      {session.user?.email}
                    </p>
                  </div>
                  <Link
                    href="/account"
                    className="block px-4 py-2 text-text-gray hover:bg-background-light transition-colors"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/orders"
                    className="block px-4 py-2 text-text-gray hover:bg-background-light transition-colors"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={() => {
                      signOut({ callbackUrl: "/" });
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-error-500 hover:bg-background-light transition-colors flex items-center space-x-2"
                  >
                    <LogOut size={18} />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-text-gray hover:text-primary-600 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden col-span-full border-t border-gray-100 py-4 space-y-2 animate-slideDown">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-text-gray hover:bg-background-light hover:text-primary-600 transition-colors rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {!session && (
              <Link
                href="/login"
                className="block px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-500 transition-colors font-medium text-center"
              >
                Login / Signup
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
