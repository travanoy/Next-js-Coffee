import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const coffee = await prisma.coffee.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(coffee, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch coffee" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, base_price, description, subcategory, in_stock, image_url } =
      await request.json();

    const price =
      base_price === undefined || base_price === null || base_price === ""
        ? null
        : Number(base_price);

    if (
      typeof name !== "string" ||
      !name.trim() ||
      price === null ||
      !Number.isFinite(price)
    ) {
      return NextResponse.json(
        { error: "Name and base_price are required" },
        { status: 400 }
      );
    }

    const newCoffee = await prisma.coffee.create({
      data: {
        name: name.trim(),
        base_price: price,
        description: description ?? "",
        subcategory: subcategory ?? "",
        in_stock: in_stock ?? true,
        image_url: image_url ?? "",
      },
    });

    return NextResponse.json(newCoffee, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create coffee" }, { status: 500 });
  }
}
