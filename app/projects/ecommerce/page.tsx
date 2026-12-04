
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "The Essential Coat",
    category: "Clothing",
    price: 189,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Classic Leather Bag",
    category: "Accessories",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
  },
  {
    id: 3,
    name: "Minimalist Watch",
    category: "Accessories",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900",
    tag: "Popular",
  },
  {
    id: 4,
    name: "Linen Summer Dress",
    category: "Clothing",
    price: 95,
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=900",
  },
  {
    id: 5,
    name: "Signature Sneakers",
    category: "Shoes",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
  },
  {
    id: 6,
    name: "Everyday Sunglasses",
    category: "Accessories",
    price: 75,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
  },
  {
    id: 7,
    name: "Premium Knitwear",
    category: "Clothing",
    price: 135,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900",
  },
  {
    id: 8,
    name: "Leather City Shoes",
    category: "Shoes",
    price: 155,
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=900",
  },
];

const categories = ["All", "Clothing", "Accessories", "Shoes"];

export default function EcommerceProject() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<{ [id: number]: number }>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartItems = products.filter((product) => cart[product.id]);

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0
  );

  function addToCart(product: Product) {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));

    setNotice(`${product.name} added to your bag`);

    window.setTimeout(() => setNotice(""), 2500);
  }

  function updateQuantity(id: number, change: number) {
    setCart((current) => {
      const nextQuantity = (current[id] || 0) + change;
      const updated = { ...current };

      if (nextQuantity <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQuantity;
      }

      return updated;
    });
  }

  function checkout() {
    window.alert(
      "Thank you for exploring Maison Élégance! This is a portfolio demonstration store. Online payments are not connected."
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#24211d]">
      {/* Announcement */}
      <div className="bg-[#24211d] px-4 py-3 text-center text-[10px] font-medium tracking-[0.2em] text-white sm:text-xs">
        COMPLIMENTARY SHIPPING ON ORDERS OVER €150
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#e9e4dc] bg-[#faf8f4]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a
            href="#home"
            className="text-xl font-semibold tracking-[0.12em] sm:text-2xl"
          >
            MAISON <span className="font-light">ÉLÉGANCE.</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs tracking-[0.12em] md:flex">
            <a href="#home" className="transition hover:text-[#9b7653]">
              HOME
            </a>
            <a href="#collection" className="transition hover:text-[#9b7653]">
              COLLECTION
            </a>
            <a href="#story" className="transition hover:text-[#9b7653]">
              OUR STORY
            </a>
            <a href="#contact" className="transition hover:text-[#9b7653]">
              CONTACT
            </a>
          </nav>

          <button
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 border border-[#d8d0c5] px-4 py-2 text-xs tracking-wider transition hover:bg-[#24211d] hover:text-white"
          >
            BAG ({cartCount})
          </button>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[570px] items-center overflow-hidden bg-[#d9d0c3] sm:min-h-[650px]"
      >
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800"
          alt="Contemporary fashion collection"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 text-white sm:px-12">
          <p className="mb-6 text-xs tracking-[0.35em] sm:text-sm">
            THE ART OF EVERYDAY STYLE
          </p>

          <h1 className="max-w-2xl text-5xl font-light leading-[1.12] tracking-tight sm:text-7xl">
            Elegance is
            <br />
            in every detail.
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-white/85 sm:text-base">
            Discover thoughtfully selected fashion and timeless essentials
            designed to make every moment feel special.
          </p>

          <a
            href="#collection"
            className="mt-10 inline-flex border border-white px-8 py-4 text-xs tracking-[0.2em] transition hover:bg-white hover:text-[#24211d]"
          >
            EXPLORE COLLECTION
          </a>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center sm:py-24">
        <p className="text-[10px] tracking-[0.35em] text-[#9b7653]">
          THE MAISON COLLECTION
        </p>

        <h2 className="mt-5 text-3xl font-light tracking-wide sm:text-4xl">
          Designed for timeless living.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77716a]">
          A considered collection of wardrobe essentials, refined accessories
          and everyday pieces. Discover your personal expression of style.
        </p>
      </section>

      {/* Products */}
      <section
        id="collection"
        className="mx-auto max-w-7xl px-5 pb-24 sm:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#9b7653]">
              CURATED FOR YOU
            </p>
            <h2 className="mt-3 text-3xl font-light sm:text-4xl">
              Discover our collection
            </h2>
          </div>

          <div className="w-full md:max-w-xs">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search the collection..."
              className="w-full border-b border-[#cfc6ba] bg-transparent px-2 py-3 text-sm outline-none placeholder:text-[#999087] focus:border-[#9b7653]"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`border px-5 py-2.5 text-[10px] tracking-[0.15em] transition ${
                activeCategory === category
                  ? "border-[#24211d] bg-[#24211d] text-white"
                  : "border-[#ded7ce] text-[#625b53] hover:border-[#24211d]"
              }`}
            >
              {category.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 sm:gap-y-14 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#eee9e2]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  {product.tag && (
                    <span className="absolute left-3 top-3 bg-[#faf8f4] px-3 py-2 text-[9px] tracking-wider">
                      {product.tag.toUpperCase()}
                    </span>
                  )}

                  <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-0 left-0 w-full translate-y-full bg-[#24211d] py-4 text-[10px] tracking-[0.18em] text-white transition duration-300 group-hover:translate-y-0 focus:translate-y-0"
                  >
                    ADD TO BAG
                  </button>
                </div>

                <div className="flex items-start justify-between gap-2 pt-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-[#92877a]">
                      {product.category}
                    </p>
                    <h3 className="mt-2 text-xs font-medium sm:text-sm">
                      {product.name}
                    </h3>
                  </div>

                  <p className="whitespace-nowrap text-xs sm:text-sm">
                    €{product.price.toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 border-b border-[#a99c8c] pb-1 text-[9px] tracking-[0.16em] md:hidden"
                >
                  ADD TO BAG
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg font-light">No products found.</p>
            <p className="mt-2 text-sm text-[#77716a]">
              Try another search or category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-5 border-b border-[#24211d] pb-1 text-xs"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}
      </section>

      {/* Brand story */}
      <section id="story" className="grid bg-[#eae4da] md:grid-cols-2">
        <div className="relative min-h-[350px]">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
            alt="Elegant fashion boutique interior"
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-8 py-20 sm:px-16 lg:px-24">
          <p className="text-[10px] tracking-[0.3em] text-[#9b7653]">
            OUR PHILOSOPHY
          </p>

          <h2 className="mt-5 text-3xl font-light leading-tight sm:text-4xl">
            Less, but better.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#70685f]">
            Maison Élégance is a demonstration of thoughtful contemporary
            retail design. Our concept celebrates simplicity, quality and
            personal style through a carefully curated selection of pieces.
          </p>

          <a
            href="#collection"
            className="mt-9 w-fit border-b border-[#24211d] pb-2 text-[10px] tracking-[0.2em]"
          >
            EXPLORE THE COLLECTION
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section id="contact" className="px-6 py-20 text-center sm:py-24">
        <p className="text-[10px] tracking-[0.3em] text-[#9b7653]">
          STAY INSPIRED
        </p>

        <h2 className="mt-4 text-3xl font-light">
          A little elegance in your inbox.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#77716a]">
          Discover new arrivals, style inspiration and updates from the Maison.
        </p>

        <p className="mt-7 text-xs text-[#92877a]">
          This demonstration store does not collect newsletter subscriptions.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-[#24211d] px-6 py-12 text-center text-white">
        <h2 className="text-xl tracking-[0.15em]">
          MAISON <span className="font-light">ÉLÉGANCE.</span>
        </h2>

        <p className="mt-4 text-xs text-white/50">
          A demonstration of modern e-commerce design.
        </p>

        <div className="mt-8 flex justify-center gap-6 text-[10px] tracking-widest text-white/70">
          <a href="#home" className="hover:text-white">
            HOME
          </a>
          <a href="#collection" className="hover:text-white">
            SHOP
          </a>
          <a href="#story" className="hover:text-white">
            ABOUT
          </a>
        </div>

        <p className="mt-10 text-[10px] text-white/40">
          © 2026 Maison Élégance. Portfolio demonstration.
        </p>
      </footer>

      {/* Notification */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 bg-[#24211d] px-6 py-4 text-center text-xs text-white shadow-xl"
        >
          {notice}
        </div>
      )}

      {/* Cart overlay */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            aria-label="Close shopping cart"
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="relative flex h-full w-full max-w-md flex-col bg-[#faf8f4] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e5ded4] px-6 py-6">
              <h2 className="text-lg font-light tracking-widest">
                YOUR BAG ({cartCount})
              </h2>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="text-2xl font-light"
              >
                ×
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="text-lg font-light">Your bag is empty.</p>
                <p className="mt-3 text-sm text-[#77716a]">
                  Discover something you love in our collection.
                </p>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-7 bg-[#24211d] px-7 py-3 text-xs tracking-widest text-white"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <div className="space-y-6">
                    {cartItems.map((product) => (
                      <div key={product.id} className="flex gap-4">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={80}
                          height={112}
                          unoptimized
                          className="h-28 w-20 bg-[#eee9e2] object-cover"
                        />

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h3 className="text-sm">{product.name}</h3>
                            <p className="mt-2 text-xs text-[#77716a]">
                              €{product.price.toFixed(2)}
                            </p>
                          </div>

                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => updateQuantity(product.id, -1)}
                              aria-label={`Decrease ${product.name} quantity`}
                              className="flex h-7 w-7 items-center justify-center border border-[#d8d0c5]"
                            >
                              −
                            </button>

                            <span className="text-xs">
                              {cart[product.id]}
                            </span>

                            <button
                              onClick={() => updateQuantity(product.id, 1)}
                              aria-label={`Increase ${product.name} quantity`}
                              className="flex h-7 w-7 items-center justify-center border border-[#d8d0c5]"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <p className="text-xs">
                          €{(product.price * cart[product.id]).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#e5ded4] px-6 py-6">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>€{cartTotal.toFixed(2)}</span>
                  </div>

                  <p className="mt-3 text-xs text-[#77716a]">
                    Shipping and taxes are not included.
                  </p>

                  <button
                    onClick={checkout}
                    className="mt-6 w-full bg-[#24211d] py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#51463c]"
                  >
                    PROCEED TO CHECKOUT
                  </button>

                  <button
                    onClick={() => setCart({})}
                    className="mt-4 w-full text-center text-xs text-[#77716a] underline"
                  >
                    Empty bag
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
