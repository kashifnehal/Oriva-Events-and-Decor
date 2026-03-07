"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Package, Calendar, DollarSign, MapPin } from "lucide-react";

export default function OrdersPage() {
  const { data: session, status } = useSession();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [bookings, setBookings] = useState<Record<string, any>[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      redirect("/login");
    }

    fetchBookings();
  }, [session, status]);

  async function fetchBookings() {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) {
        const data = await res.json();
        setBookings(data.bookings || []);
      }
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600">Track your event decoration bookings</p>
        </div>

        {/* Orders List */}
        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Package size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No Orders Yet
            </h2>
            <p className="text-gray-600 mb-6">
              You haven&apos;t made any decoration bookings yet.
            </p>
            <Link
              href="/products"
              className="inline-block bg-brand-primary text-white px-6 py-3 rounded-lg hover:bg-brand-dark transition font-semibold"
            >
              Browse Packages
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {booking.product?.title || "Decoration Package"}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Booking #{booking.bookingNumber}
                      </p>
                    </div>
                    <div
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        booking.paymentStatus === "completed"
                          ? "bg-green-100 text-green-700"
                          : booking.paymentStatus === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {booking.paymentStatus === "completed"
                        ? "Confirmed"
                        : booking.paymentStatus === "pending"
                          ? "Pending"
                          : "Failed"}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {/* Date */}
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-600">Date</p>
                        <p className="font-semibold text-gray-900">
                          {new Date(booking.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Time */}
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-600">Time</p>
                        <p className="font-semibold text-gray-900 capitalize">
                          {booking.timeSlot}
                        </p>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-600">Location</p>
                        <p className="font-semibold text-gray-900">
                          {booking.city}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <DollarSign size={18} className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-600">Amount</p>
                        <p className="font-semibold text-gray-900">
                          ₹{booking.finalPrice.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {booking.specialInstructions && (
                    <div className="mb-4 p-3 bg-gray-50 rounded">
                      <p className="text-sm text-gray-700">
                        <strong>Special Instructions:</strong>{" "}
                        {booking.specialInstructions}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-4 border-t border-gray-200">
                    <button className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 transition">
                      View Details
                    </button>
                    <button className="flex-1 border-2 border-brand-primary text-brand-primary font-semibold py-2 rounded-lg hover:bg-pink-50 transition">
                      Contact Support
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
