import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

// Generate a random 4-digit OTP
function generateOTP(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone } = body;

    if (!phone || phone.length < 10) {
      return NextResponse.json(
        { error: "Invalid phone number" },
        { status: 400 },
      );
    }

    // Normalize phone number
    const normalizedPhone = phone.replace(/\D/g, "").slice(-10);
    const fullPhone = `91${normalizedPhone}`;

    // Generate OTP
    const otp = generateOTP();

    // Delete any existing OTPs for this phone
    await prisma.oTPStore.deleteMany({
      where: { phone: fullPhone },
    });

    // Store OTP in database with 10-minute expiry
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await prisma.oTPStore.create({
      data: {
        phone: fullPhone,
        otp,
        expiresAt,
        attempts: 0,
      },
    });

    // TODO: Send OTP via WhatsApp using Twilio or similar service
    // For now, we'll log it (in production, use actual WhatsApp API)
    console.log(`[OTP] Sent to ${fullPhone}: ${otp}`);

    // In development, return OTP in response for testing
    const isDevelopment = process.env.NODE_ENV === "development";
    if (isDevelopment) {
      console.log(`✅ OTP for testing: ${otp}`);
    }

    return NextResponse.json(
      {
        success: true,
        message: "OTP sent to WhatsApp",
        ...(isDevelopment && { otp }), // Only in development
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Send OTP error:", error);
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
  }
}
