"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-96 md:min-h-screen w-full overflow-hidden bg-gradient-to-r from-primary-600 via-secondary-400 to-accent-400">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <svg
          className="absolute w-full h-full opacity-10"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="dots"
              patternUnits="userSpaceOnUse"
              width="40"
              height="40"
            >
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#dots)" />
        </svg>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl animate-pulse"
        style={{ animationDelay: "0.5s" }}
      ></div>
      <div
        className="absolute top-1/2 right-1/4 w-24 h-24 bg-white opacity-5 rounded-full blur-2xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col justify-center items-start min-h-96 md:min-h-screen py-12 md:py-0">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 mb-6 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full border border-white/30 animate-slideUp">
            <Sparkles size={18} />
            <span className="text-sm font-medium">
              Premium Decoration Services
            </span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slideUp"
            style={{ animationDelay: "0.1s" }}
          >
            Make Every{" "}
            <span className="text-white drop-shadow-lg">Celebration</span>
            <br />
            <span className="text-yellow-200">Magical</span> ✨
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/90 max-w-2xl mb-8 leading-relaxed animate-slideUp"
            style={{ animationDelay: "0.2s" }}
          >
            Premium balloon and decoration services for birthdays,
            anniversaries, proposals, and all your special celebrations.
            Professional decorators available in your city.
          </p>

          {/* Feature List */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 w-full max-w-2xl animate-slideUp"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-sm text-white/80">Happy Clients</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">50+</div>
              <div className="text-sm text-white/80">Cities</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">100+</div>
              <div className="text-sm text-white/80">Designs</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm text-white/80">Support</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-slideUp"
            style={{ animationDelay: "0.4s" }}
          >
            <Link
              href="/categories"
              className="inline-flex items-center justify-center space-x-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              <span>Book Decoration</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <span>View Gallery</span>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block animate-bounce">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-light to-transparent"></div>
    </section>
  );
}
