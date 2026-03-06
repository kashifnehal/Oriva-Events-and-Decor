"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertCircle, CheckCircle, Loader } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    specialRequests: "",
    paymentMethod: "razorpay",
  });

  const [bookingData, setBookingData] = useState<any>(null);

  useEffect(() => {
    // Load booking data from localStorage
    const data = localStorage.getItem("bookingData");
    if (data) {
      setBookingData(JSON.parse(data));
    }

    // Pre-fill email from session
    if (session?.user?.email) {
      setFormData((prev) => ({
        ...prev,
        email: session.user?.email || "",
        fullName: session.user?.name || "",
      }));
    }
  }, [session]);

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No booking data
          </h2>
          <p className="text-gray-600 mb-4">Please select a product first</p>
          <button
            onClick={() => router.push("/products")}
            className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-dark"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Create booking
      const bookingRes = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: bookingData.productId,
          cityId: "default-city",
          eventDate: bookingData.eventDate,
          timeSlot: bookingData.timeSlot,
          address: formData.address,
          specialRequests: formData.specialRequests,
          paymentMethod: formData.paymentMethod,
        }),
      });

      if (!bookingRes.ok) {
        throw new Error("Failed to create booking");
      }

      const booking = await bookingRes.json();
      setBookingId(booking.booking.bookingNumber);

      // Process payment
      const paymentRes = await fetch("/api/payment/create-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: bookingData.price,
          bookingId: booking.booking.id,
          paymentMethod: formData.paymentMethod,
        }),
      });

      if (!paymentRes.ok) {
        throw new Error("Payment failed");
      }

      setSuccess(true);
      localStorage.removeItem("bookingData");

      // Redirect to home after 3 seconds
      setTimeout(() => {
        router.push("/");
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  // Success Screen
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-gray-600 mb-4">
            Your event decoration booking has been confirmed
          </p>

          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-1">Booking Number</p>
            <p className="font-bold text-xl text-green-600">{bookingId}</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">
              Package: {bookingData.productTitle}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              Amount: ₹{bookingData.price.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              Date: {new Date(bookingData.eventDate).toLocaleDateString()}
            </p>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Redirecting to home in 3 seconds...
          </p>

          <button
            onClick={() => router.push("/")}
            className="w-full bg-brand-primary text-white font-semibold py-2 rounded-lg hover:bg-brand-dark"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Complete Your Booking
          </h1>
          <p className="text-gray-600">Step {step} of 3</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-8">
              {error && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-start gap-3">
                  <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Error</p>
                    <p>{error}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Address */}
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                      Delivery Address
                    </h2>

                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />

                      <input
                        type="tel"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />

                      <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />

                      <input
                        type="text"
                        placeholder="Street Address"
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />

                      <input
                        type="text"
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />

                      <input
                        type="text"
                        placeholder="State"
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />

                      <input
                        type="text"
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={(e) =>
                          setFormData({ ...formData, pincode: e.target.value })
                        }
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                        required
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full bg-brand-primary text-white font-semibold py-3 rounded-lg hover:bg-brand-dark transition"
                    >
                      Continue to Details
                    </button>
                  </div>
                )}

                {/* Step 2: Special Requests */}
                {step === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                      Special Requests
                    </h2>

                    <textarea
                      placeholder="Any special requests or instructions for our team?"
                      value={formData.specialRequests}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specialRequests: e.target.value,
                        })
                      }
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary outline-none"
                    />

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="flex-1 bg-brand-primary text-white font-semibold py-3 rounded-lg hover:bg-brand-dark transition"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">
                      Payment Method
                    </h2>

                    <div className="space-y-3">
                      {["razorpay", "stripe", "upi"].map((method) => (
                        <label
                          key={method}
                          className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                            formData.paymentMethod === method
                              ? "border-brand-primary bg-pink-50"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method}
                            checked={formData.paymentMethod === method}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                paymentMethod: e.target.value,
                              })
                            }
                            className="mr-3"
                          />
                          <span className="font-semibold text-gray-900 capitalize">
                            {method}
                          </span>
                        </label>
                      ))}
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                      <p className="text-sm text-blue-800">
                        <strong>Note:</strong> This is a demo checkout. Payment
                        processing is simulated.
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-brand-primary text-white font-semibold py-3 rounded-lg hover:bg-brand-dark transition disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <Loader size={20} className="animate-spin" />
                            Processing...
                          </>
                        ) : (
                          "Complete Booking"
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Booking Summary
              </h3>

              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between">
                  <span className="text-gray-600">Package</span>
                  <span className="font-semibold text-gray-900">
                    {bookingData.productTitle}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date</span>
                  <span className="font-semibold text-gray-900">
                    {new Date(bookingData.eventDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time Slot</span>
                  <span className="font-semibold text-gray-900 capitalize">
                    {bookingData.timeSlot}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xl font-bold text-brand-primary mb-4">
                <span>Total Amount:</span>
                <span>₹{bookingData.price.toLocaleString()}</span>
              </div>

              <p className="text-xs text-gray-500 text-center">
                You will receive a confirmation email once your booking is
                confirmed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
