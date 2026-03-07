"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MessageCircle,
  Mail,
  Phone,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [step, setStep] = useState<"number" | "otp">("number");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(0);
  const [displayOtp, setDisplayOtp] = useState("");

  // Send OTP via WhatsApp
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phoneNumber }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send OTP");
      }

      // Store OTP for development (show in a toast-like message)
      if (data.otp) {
        setDisplayOtp(data.otp);
      }

      // Show success message
      setSuccess(`✅ OTP sent to +91 ${phoneNumber}`);

      // Move to OTP verification step
      setTimeout(() => {
        setStep("otp");
        setTimer(300); // 5 minutes
        setSuccess("");

        // Start countdown timer
        const interval = setInterval(() => {
          setTimer((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }, 500);
    } catch (err: any) {
      setError(err.message || "Failed to send OTP. Please try again.");
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 4) {
      setError("Please enter a valid 4-digit OTP");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phoneNumber, otp: otpString }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || "Invalid OTP");
      }

      // Show success message
      setSuccess("✅ OTP verified successfully!");

      // Store token
      localStorage.setItem("token", data.token);

      // Redirect after brief delay
      setTimeout(() => {
        router.push("/");
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Failed to verify OTP");
      setLoading(false);
    }
  };

  // Handle OTP input change
  const handleOtpChange = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Only keep last digit

    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    setOtp(newOtp);
  };

  const handleResendOTP = async () => {
    if (timer > 0) return;

    setLoading(true);
    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phoneNumber }),
      });

      if (!response.ok) throw new Error("Failed to resend OTP");

      setTimer(300);
      setOtp(["", "", "", ""]);
      setError("");

      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setStep("number");
    setPhoneNumber("");
    setOtp(["", "", "", ""]);
    setError("");
    setSuccess("");
    setDisplayOtp("");
    setTimer(0);
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-900/40 to-neutral-900/20 backdrop-blur-sm flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Modal Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-neutral-200 relative">
          {/* Close Button */}
          <button
            onClick={handleCloseModal}
            className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-neutral-600 transition-colors text-2xl font-bold"
          >
            ×
          </button>

          {/* Header */}
          <div className="text-center mb-8 pt-2">
            {step === "number" ? (
              <>
                <h1 className="text-3xl font-bold text-primary-600 mb-1">
                  Login/Register
                </h1>
                <p className="text-sm text-neutral-600">Teventzz.com</p>
              </>
            ) : (
              <>
                <h1 className="text-2xl font-bold text-neutral-900">
                  Verify OTP
                </h1>
                <p className="text-sm text-neutral-600 mt-1">
                  Enter the code sent to +91 {phoneNumber.slice(-10)}
                </p>
              </>
            )}

            {/* Development OTP Display */}
            {displayOtp && step === "number" && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-neutral-600 font-semibold">
                  🔐 Dev Mode - OTP:
                </p>
                <p className="text-lg font-bold text-blue-600 font-mono">
                  {displayOtp}
                </p>
              </div>
            )}
          </div>

          {step === "number" ? (
            // Step 1: Phone Number
            <form onSubmit={handleSendOTP} className="space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-neutral-800 mb-3">
                  WhatsApp Number
                </label>
                <div className="flex gap-2">
                  {/* Country Code */}
                  <div className="flex items-center px-4 py-3 border-2 border-neutral-300 rounded-xl bg-neutral-50">
                    <span className="text-neutral-800 font-bold text-base">+91</span>
                  </div>
                  {/* Phone Input */}
                  <div className="flex-1 relative">
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={phoneNumber}
                      onChange={(e) =>
                        setPhoneNumber(
                          e.target.value.replace(/\D/g, "").slice(-10),
                        )
                      }
                      placeholder="Mobile Number"
                      className="w-full px-4 py-3 border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 text-base placeholder:text-neutral-400 transition-all"
                      required
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 text-xs font-semibold">
                      {phoneNumber.length}/10
                    </span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              {success && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || phoneNumber.length < 10}
                className="w-full bg-accent-400 hover:bg-accent-500 disabled:bg-neutral-300 text-white font-bold py-4 px-4 rounded-xl transition-all disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mt-6"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="text-lg">{loading ? "Sending OTP..." : "Send OTP"}</span>
              </button>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neutral-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-neutral-600 font-medium">
                    or login using
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  className="w-full border-2 border-neutral-300 text-neutral-700 font-semibold py-3 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" />
                  SMS
                </button>
                <button
                  type="button"
                  className="w-full border-2 border-neutral-300 text-neutral-700 font-semibold py-3 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all flex items-center justify-center gap-3"
                >
                  <Mail className="w-5 h-5" />
                  Email
                </button>
              </div>

              {/* Terms */}
              <p className="text-xs text-neutral-600 text-center pt-2">
                By continuing I agree to Teventzz's{" "}
                <Link
                  href="/terms"
                  className="text-primary-600 hover:underline font-semibold"
                >
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-primary-600 hover:underline font-semibold"
                >
                  Privacy Policy
                </Link>
              </p>
            </form>
          ) : (
            // Step 2: OTP Verification
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setStep("number");
                    setOtp(["", "", "", ""]);
                    setError("");
                    setSuccess("");
                    setDisplayOtp("");
                  }}
                  className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1 mb-4 transition-colors"
                >
                  ← Back
                </button>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-neutral-800 mb-4">
                  Enter 4-Digit Code
                </label>
                <div className="flex gap-3 justify-center mb-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="w-14 h-14 text-center text-2xl font-bold border-2 border-neutral-300 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                    />
                  ))}
                </div>

                {/* Show OTP in development for testing */}
                {displayOtp && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-center mb-4">
                    <p className="text-xs text-neutral-600">
                      Dev Mode - Use OTP:
                    </p>
                    <p className="text-lg font-mono font-bold text-blue-600">
                      {displayOtp}
                    </p>
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              {success && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || otp.join("").length < 4}
                className="w-full bg-accent-400 hover:bg-accent-500 text-white font-bold py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

              <div className="text-center">
                {timer > 0 ? (
                  <p className="text-neutral-600 text-sm font-medium">
                    Resend in{" "}
                    <span className="font-bold text-primary-600">
                      {Math.floor(timer / 60)}:
                      {String(timer % 60).padStart(2, "0")}
                    </span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    disabled={loading}
                    className="text-primary-600 hover:text-primary-700 font-semibold text-sm disabled:opacity-50 transition-colors"
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              {/* Terms */}
              <p className="text-xs text-neutral-600 text-center">
                By continuing I agree to Teventzz's{" "}
                <Link
                  href="/terms"
                  className="text-primary-600 hover:underline font-semibold"
                >
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-primary-600 hover:underline font-semibold"
                >
                  Privacy Policy
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
