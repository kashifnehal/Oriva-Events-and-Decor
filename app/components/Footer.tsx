"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Heart,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
    Services: [
      { label: "Birthday Decoration", href: "/categories/birthday" },
      { label: "Anniversary Decoration", href: "/categories/anniversary" },
      { label: "Baby Shower", href: "/categories/baby-shower" },
      { label: "Proposal Setup", href: "/categories/proposal" },
    ],
    Support: [
      { label: "FAQ", href: "/faq" },
      { label: "Booking Guide", href: "/booking-guide" },
      { label: "Pricing", href: "/pricing" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cancellation Policy", href: "/cancellation" },
      { label: "Partner With Us", href: "/partner" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-text-dark text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center space-x-2 text-2xl font-bold text-white mb-6"
            >
              <span>🎉</span>
              <span>EventDecor</span>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Making celebrations magical with premium decoration services
              across India.
            </p>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-sm text-gray-400">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>Multiple cities across India</span>
              </div>
              <div className="flex items-start space-x-3 text-sm text-gray-400">
                <Phone size={18} className="flex-shrink-0 mt-0.5" />
                <span>+91 XXXX-XXXX-XXXX</span>
              </div>
              <div className="flex items-start space-x-3 text-sm text-gray-400">
                <Mail size={18} className="flex-shrink-0 mt-0.5" />
                <span>support@eventdecor.com</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="lg:col-span-1">
              <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-primary-400 transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-primary-600 to-accent-400 rounded-2xl p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Stay Updated
              </h3>
              <p className="text-white/90 text-sm">
                Get exclusive deals and decoration ideas delivered to your inbox
              </p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-lg text-text-dark placeholder-text-light focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-text-dark text-white rounded-lg font-medium hover:bg-text-gray transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social Links & WhatsApp CTA */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-8">
          <div className="flex items-center space-x-6 mb-6 md:mb-0">
            <span className="text-gray-400 text-sm">Follow us:</span>
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-medium transition-all duration-200"
          >
            <MessageCircle size={18} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 bg-black/30 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} EventDecor. All rights reserved.
            </p>
            <div className="flex items-center justify-center space-x-1 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart size={16} className="text-primary-400 fill-primary-400" />
              <span>in India</span>
            </div>
            <div className="flex space-x-6 text-gray-400 text-sm">
              <Link
                href="/sitemap"
                className="hover:text-primary-400 transition-colors"
              >
                Sitemap
              </Link>
              <Link
                href="/accessibility"
                className="hover:text-primary-400 transition-colors"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
