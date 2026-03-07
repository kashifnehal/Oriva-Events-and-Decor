"use client";

import Link from "next/link";
import { CheckCircle, Users, Award, Zap } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { icon: CheckCircle, label: "Projects Completed", value: "5000+" },
    { icon: Users, label: "Happy Customers", value: "10000+" },
    { icon: Award, label: "Years in Business", value: "8+" },
    { icon: Zap, label: "Professional Decorators", value: "150+" },
  ];

  const features = [
    {
      title: "Quality Guaranteed",
      description:
        "We ensure every decoration is perfectly executed with attention to detail",
    },
    {
      title: "Custom Solutions",
      description:
        "Tailor-made decoration packages to match your unique event needs",
    },
    {
      title: "Expert Team",
      description:
        "Trained professionals with years of experience in event decoration",
    },
    {
      title: "Affordable Pricing",
      description:
        "Competitive rates without compromising on quality and service",
    },
    {
      title: "Quick Service",
      description:
        "Fast setup and professional execution to put on the perfect event",
    },
    {
      title: "24/7 Support",
      description:
        "Dedicated customer support team available when you need us most",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-primary to-pink-500 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About EventDecor
          </h1>
          <p className="text-xl opacity-90">
            Making celebrations magical since 2016
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <Icon className="mx-auto text-brand-primary mb-4" size={32} />
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg mb-4">
                At EventDecor, we believe every celebration deserves to be
                special. Our mission is to transform ordinary events into
                extraordinary memories through creative and professional
                decoration services.
              </p>
              <p className="text-gray-600 text-lg mb-6">
                We&apos;re committed to providing affordable, high-quality
                decoration services that bring joy and excitement to every
                celebration.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-brand-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-dark transition"
              >
                Get in Touch
              </Link>
            </div>
            <div className="h-96 bg-gradient-to-br from-pink-200 to-blue-200 rounded-lg"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Why Choose EventDecor?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Meet Our Team
          </h2>
          <p className="text-gray-600 text-center text-lg mb-12 max-w-3xl mx-auto">
            Our team of passionate event decorators brings creativity,
            expertise, and dedication to every project. With years of combined
            experience, we&apos;re ready to make your event unforgettable.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((member) => (
              <div key={member} className="text-center">
                <div className="w-40 h-40 mx-auto bg-gradient-to-br from-pink-200 to-blue-200 rounded-full mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900">
                  Team Member {member}
                </h3>
                <p className="text-gray-600">Lead Decorator</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-brand-primary to-pink-500 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Event?</h2>
          <p className="mb-6 text-lg opacity-90">
            Let&apos;s create magical moments together
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-brand-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Browse Our Packages
          </Link>
        </div>
      </div>
    </div>
  );
}
