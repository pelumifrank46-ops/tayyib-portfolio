
"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "The Essential Coat",
    category: "Clothing",
    price: 189,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200",
    description:
      "A refined wardrobe essential designed for effortless everyday elegance. Its timeless silhouette makes it an ideal piece for both relaxed and sophisticated looks.",
    details: ["Timeless tailored silhouette", "Versatile styling", "Premium-inspired design"],
  },
  {
    id: 2,
    name: "Classic Leather Bag",
    category: "Accessories",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200",
    description:
      "A versatile everyday bag with a clean, understated silhouette. Designed to complement a wide range of personal styles.",
    details: ["Minimalist design", "Everyday styling", "Elegant finish"],
  },
  {
    id: 3,
    name: "Minimalist Watch",
    category: "Accessories",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1200",
    description:
      "A timeless accessory with a clean dial and understated character. An elegant finishing touch for everyday outfits.",
    details: ["Minimalist appearance", "Classic styling", "Versatile accessory"],
  },
  {
    id: 4,
    name: "Linen Summer Dress",
    category: "Clothing",
    price: 95,
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200",
    description:
      "A graceful seasonal piece with a relaxed silhouette. Made to inspire effortless styling throughout warmer days.",
    details: ["Relaxed silhouette", "Seasonal styling", "Easy to accessorize"],
  },
  {
    id: 5,
    name: "Signature Sneakers",
    category: "Shoes",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
    description:
      "A contemporary footwear design that brings a fresh finish to everyday outfits. A versatile addition to a modern wardrobe.",
    details: ["Contemporary styling", "Everyday versatility", "Modern design"],
  },
  {
    id: 6,
    name: "Everyday Sunglasses",
    category: "Accessories",
    price: 75,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200",
    description:
      "A distinctive accessory designed to add a polished finishing touch to everyday looks.",
    details: ["Classic-inspired shape", "Easy everyday styling", "Statement accessory"],
  },
  {
    id: 7,
    name: "Premium Knitwear",
    category: "Clothing",
    price: 135,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200",
    description:
      "An understated wardrobe layer designed for versatile styling. Its simple aesthetic works across relaxed and refined outfits.",
    details: ["Versatile layering", "Clean aesthetic", "Timeless styling"],
  },
  {
    id: 8,
    name: "Leather City Shoes",
    category: "Shoes",
    price: 155,
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=1200",
    description:
      "A polished footwear concept created for a refined everyday wardrobe. Its classic-inspired design pairs easily with smart and casual looks.",
    details: ["Refined appearance", "Versatile styling", "Classic-inspired design"],
  },
];

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const product = products.find(
    (item) => item.id === Number(params.id)
  );

  function addToBag() {
    if (!product) return;

    const existingCart = JSON.parse(
      localStorage.getItem("maison-cart") || "{}"
    );

    existingCart[product.id] =
      (existingCart[product.id] || 0) + quantity;

    localStorage.setItem(
      "maison-cart",
      JSON.stringify(existingCart)
    );

    setMessage("Product added to your bag!");
  }

  if (!product) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#faf8f4] px-6 text-center">
        <h1 className="text-3xl font-light">Product not found</h1>
        <p className="mt-3 text-sm text-[#77716a]">
          This product may no longer be available.
        </p>
        <Link
          href="/projects/ecommerce"
          className="mt-7 bg-[#24211d] px-7 py-3 text-xs tracking-widest text-white"
        >
          RETURN TO STORE
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#24211d]">
      <header className="border-b border-[#e9e4dc] px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/projects/ecommerce"
            className="text-lg font-semibold tracking-[0.12em]"
          >
            MAISON <span className="font-light">ÉLÉGANCE.</span>
          </Link>

          <Link
            href="/projects/ecommerce"
            className="text-xs tracking-widest hover:text-[#9b7653]"
          >
            BACK TO COLLECTION
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 flex gap-2 text-xs text-[#8c8277]">
          <Link href="/projects/ecommerce">Home</Link>
          <span>/</span>
          <Link href="/projects/ecommerce#collection">Collection</Link>
          <span>/</span>
          <span className="text-[#24211d]">{product.name}</span>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div className="relative min-h-[420px] bg-[#eee9e2]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="max-h-[750px] object-cover"
            />
          </div>

          <div className="flex flex-col justify-center py-6">
            <p className="text-[10px] tracking-[0.3em] text-[#9b7653]">
              {product.category.toUpperCase()}
            </p>

            <h1 className="mt-5 text-4xl font-light leading-tight sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-6 text-xl">
              €{product.price.toFixed(2)}
            </p>

            <div className="my-8 h-px bg-[#e5ded4]" />

            <p className="text-sm leading-8 text-[#77716a]">
              {product.description}
            </p>

            <div className="mt-9">
              <h2 className="text-xs font-semibold tracking-widest">
                PRODUCT DETAILS
              </h2>

              <ul className="mt-5 space-y-3">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-3 text-sm text-[#77716a]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9b7653]" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <span className="text-xs tracking-widest">QUANTITY</span>

              <div className="flex items-center border border-[#d8d0c5]">
                <button
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  className="px-4 py-3"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="min-w-8 text-center text-sm">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((current) => current + 1)
                  }
                  className="px-4 py-3"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={addToBag}
              className="mt-8 w-full bg-[#24211d] px-8 py-5 text-xs tracking-[0.2em] text-white transition hover:bg-[#51463c]"
            >
              ADD TO BAG — €{(product.price * quantity).toFixed(2)}
            </button>

            {message && (
              <p role="status" className="mt-4 text-sm text-green-700">
                {message}
              </p>
            )}

            <p className="mt-6 text-xs leading-6 text-[#92877a]">
              This is a portfolio demonstration. Online payment and order
              processing are not connected.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}