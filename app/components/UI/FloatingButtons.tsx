"use client";

import React from "react";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "./Button";

export function FloatingButtons() {
  const handleWhatsApp = () => {
    const message = "Hi, I have a query about your decoration services.";
    const phone = "919658253437";
    window.open(
      `https://api.whatsapp.com/send/?phone=${phone}&text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  const handleCall = () => {
    window.location.href = "tel:+919658253437";
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-sm z-40">
      <Button
        variant="success"
        size="md"
        onClick={handleWhatsApp}
        className="rounded-full w-14 h-14 p-0 shadow-lg hover:shadow-xl"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={24} />
      </Button>
      <Button
        variant="primary"
        size="md"
        onClick={handleCall}
        className="rounded-full w-14 h-14 p-0 shadow-lg hover:shadow-xl"
        title="Call us"
      >
        <Phone size={24} />
      </Button>
    </div>
  );
}
