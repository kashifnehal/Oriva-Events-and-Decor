import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { phone, otp } = body;

    if (!phone || !otp) {
      return NextResponse.json(
        { error: "Phone and OTP are required" },
        { status: 400 },
      );
    }

    // Normalize phone number
    const normalizedPhone = phone.replace(/\D/g, "").slice(-10);
    const fullPhone = `91${normalizedPhone}`;

    // Find OTP record
    const otpRecord = await prisma.oTPStore.findFirst({
      where: { phone: fullPhone },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRecord) {
      return NextResponse.json(
        { error: "OTP not found or expired" },
        { status: 400 },
      );
    }

    // Check if OTP is expired
    if (new Date() > otpRecord.expiresAt) {
      return NextResponse.json({ error: "OTP has expired" }, { status: 400 });
    }

    // Check if OTP matches
    if (otpRecord.otp !== otp) {
      // Increment attempts
      await prisma.oTPStore.update({
        where: { id: otpRecord.id },
        data: { attempts: otpRecord.attempts + 1 },
      });

      // Block after 5 attempts
      if (otpRecord.attempts >= 5) {
        return NextResponse.json(
          { error: "Too many attempts. Please request a new OTP." },
          { status: 400 },
        );
      }

      return NextResponse.json({ error: "Invalid OTP" }, { status: 400 });
    }

    // OTP is valid - create or update user
    let user = await prisma.user.findUnique({
      where: { phone: fullPhone },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          phone: fullPhone,
          verified: true,
        },
      });
    } else {
      user = await prisma.user.update({
        where: { phone: fullPhone },
        data: { verified: true },
      });
    }

    // Delete the OTP record
    await prisma.oTPStore.delete({
      where: { id: otpRecord.id },
    });

    // Create JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        phone: user.phone,
      },
      JWT_SECRET,
      { expiresIn: "30d" },
    );

    return NextResponse.json(
      {
        success: true,
        message: "OTP verified successfully",
        token,
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
          email: user.email,
          verified: user.verified,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Verify OTP error:", error);
    return NextResponse.json(
      { error: "Failed to verify OTP" },
      { status: 500 },
    );
  }
}
