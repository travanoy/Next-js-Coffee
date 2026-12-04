import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const coffee = await prisma.coffee.findUnique({
    where: { id },
  });

  if (!coffee) {
    return NextResponse.json({ error: "Coffee not found" }, { status: 404 });
  }

  return NextResponse.json(coffee);
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const { name, base_price, description, subcategory, in_stock, image_url } =
      await request.json();

    const existing = await prisma.coffee.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Coffee not found" }, { status: 404 });
    }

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

    const updatedCoffee = await prisma.coffee.update({
      where: { id },
      data: {
        name: name.trim(),
        base_price: price,
        description: description ?? existing.description,
        subcategory: subcategory ?? existing.subcategory,
        in_stock: in_stock ?? existing.in_stock,
        image_url: image_url ?? existing.image_url,
      },
    });

    return NextResponse.json(updatedCoffee);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update coffee" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    const existing = await prisma.coffee.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Coffee not found" }, { status: 404 });
    }

    await prisma.coffee.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Coffee deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete coffee" }, { status: 500 });
  }
}
