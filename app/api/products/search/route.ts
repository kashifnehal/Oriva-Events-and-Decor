import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const q = searchParams.get("q") || "";

    if (!q || q.length < 2) {
      return NextResponse.json({ products: [] });
    }

    // Fetch all products and filter in JavaScript (SQLite doesn't support case-insensitive search)
    const allProducts = await prisma.product.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        thumbnail: true,
        price: true,
        rating: true,
        ratingCount: true,
      },
    });

    // Filter by title (case-insensitive)
    const filtered = allProducts.filter((p) =>
      p.title.toLowerCase().includes(q.toLowerCase()),
    );

    // Return top 10 results
    const products = filtered.slice(0, 10);

    return NextResponse.json(
      {
        products: products.map((p) => ({
          ...p,
          rating: p.rating || 0,
          ratingCount: p.ratingCount || 0,
        })),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Failed to search products" },
      { status: 500 },
    );
  }
}
