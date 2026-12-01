import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Coffee } from "@/entities/coffee/types/coffee.types";

async function getCoffee(id: string): Promise<Coffee | null> {
  const response = await fetch(`http://localhost:3000/api/coffee/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) return null;
  return response.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const coffee = await getCoffee(id);

  if (!coffee) {
    return { title: "Coffee Shop | Not found" };
  }

  return {
    title: `Coffee Shop | ${coffee.name}`,
    description: coffee.description,
  };
}

export default async function CoffeePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const coffee = await getCoffee(id);

  if (!coffee) notFound();

  return (
    <div className="mx-auto mt-32 max-w-2xl px-6 pb-16">
      <h1 className="font-playfair text-4xl text-white">{coffee.name}</h1>
      <p className="mt-2 text-sm text-white/70">{coffee.subcategory}</p>
      <p className="mt-6 text-white">{coffee.description}</p>
      <p className="mt-6 font-playfair text-2xl text-white">
        ${coffee.base_price.toFixed(2)}
      </p>
      <p className="mt-2 text-sm text-white/60">
        {coffee.in_stock ? "In stock" : "Out of stock"}
      </p>
    </div>
  );
}
