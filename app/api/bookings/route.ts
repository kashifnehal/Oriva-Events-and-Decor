import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const {
      productId,
      cityId,
      eventDate,
      timeSlot,
      address,
      specialRequests,
      paymentMethod,
    } = await req.json();

    // Get user
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Get product
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    // Generate booking number
    const bookingNumber = `EDB-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        bookingNumber,
        userId: user.id,
        productId,
        cityId,
        city: "selected_city",
        date: new Date(eventDate),
        timeSlot,
        address,
        specialInstructions: specialRequests,
        basePrice: product.price,
        finalPrice: product.price,
        paymentMethod,
      },
    });

    return NextResponse.json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { bookings: { include: { product: true } } },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ bookings: user.bookings });
  } catch (error) {
    console.error("Get bookings error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
