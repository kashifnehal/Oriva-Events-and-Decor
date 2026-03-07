"use client";

import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=%2B919658253437&text=Hi%2C+I+have+a+query.&type=phone_number&app_absent=0";
const PHONE_NUMBER = "919658253437";

export function FloatingContactButtons() {
  const handleCall = () => {
    window.location.href = `tel:+${PHONE_NUMBER}`;
  };

  return (
    <div className="fixed bottom-lg right-lg z-40 flex flex-col gap-md">
      {/* WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-accent-400 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 hover:bg-accent-500"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>

      {/* Call Button */}
      <button
        onClick={handleCall}
        className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 hover:bg-primary-700"
        aria-label="Call Us"
      >
        <Phone className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
