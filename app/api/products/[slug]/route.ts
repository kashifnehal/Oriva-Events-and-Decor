import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        reviews: {
          include: { user: { select: { name: true, image: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    // Parse JSON fields
    const processedProduct = {
      ...product,
      images:
        typeof product.images === "string" ? JSON.parse(product.images) : [],
      inclusions:
        typeof product.inclusions === "string"
          ? JSON.parse(product.inclusions)
          : [],
    };

    return NextResponse.json(processedProduct);
  } catch (error) {
    console.error("Product error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
