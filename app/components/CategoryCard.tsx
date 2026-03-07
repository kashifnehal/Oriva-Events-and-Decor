"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  id: string;
  name: string;
  slug: string;
  image: string;
  count: number;
  color: string;
}

export default function CategoryCard({
  id,
  name,
  slug,
  image,
  count,
  color,
}: CategoryCardProps) {
  return (
    <Link href={`/products?category=${slug}`}>
      <div className="group relative w-full h-64 md:h-72 rounded-2xl overflow-hidden shadow-soft-md hover:shadow-soft-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer card">
        {/* Background Image */}
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br opacity-70 group-hover:opacity-80 transition-opacity duration-300"
          style={{
            background: `linear-gradient(135deg, ${color}ee 0%, ${color}cc 100%)`,
          }}
        ></div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
            {name}
          </h3>

          {/* Count */}
          <p className="text-white/90 text-sm mb-4">
            {count === 1 ? `${count} Package` : `${count} Packages`}
          </p>

          {/* CTA Text */}
          <div className="flex items-center space-x-2 text-white font-semibold group-hover:translate-x-2 transition-transform duration-300">
            <span>Explore</span>
            <ArrowRight size={18} />
          </div>
        </div>

        {/* Hover Border */}
        <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-2xl transition-all duration-300"></div>
      </div>
    </Link>
  );
}
