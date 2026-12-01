import { Suspense } from "react";
import Link from "next/link";
import Loading from "@/app/loading";
import { Coffee } from "@/entities/coffee/types/coffee.types";

export const metadata = {
  title: "Coffee Shop | Menu",
  description: "Menu Page",
};

async function CoffeeList() {
  const response = await fetch("http://localhost:3000/api/coffee", {
    cache: "no-store",
  });
  const coffee: Coffee[] = await response.json();

  if (!coffee.length) {
    return <p className="p-10 text-center text-white">No coffee yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 p-10 md:grid-cols-2 lg:grid-cols-3">
      {coffee.map((item) => (
        <Link
          key={item.id}
          href={`/menu/${item.id}`}
          className="flex flex-col gap-2 border-2 border-white p-4 transition-colors hover:bg-white/10"
        >
          <h2 className="font-playfair text-2xl text-white">{item.name}</h2>
          <p className="text-sm text-white/70">{item.subcategory}</p>
          <p className="line-clamp-3 text-sm text-white">{item.description}</p>
          <p className="mt-auto font-playfair text-lg text-white">
            ${item.base_price.toFixed(2)}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function Menu() {
  return (
    <div className="min-h-screen pt-36">
      <h1 className="text-center font-playfair text-4xl text-white">Menu</h1>
      <Suspense fallback={<Loading />}>
        <CoffeeList />
      </Suspense>
    </div>
  );
}
