
"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { ArrowRight, Check, ShoppingCart } from "lucide-react";
import { addToCart } from "@/app/libs/redux/features/cart/cartSlice";
import { toast } from "./utils/ToastProvider";

const products = [
  {
    id: "detox-kadha",
    name: "Detox Kadha",
    subtitle: "Traditional Herbal Wellness",
    price: 499, // Replace with actual selling price
    image: "/assets/kadha2.jpeg",
    description:
      "A blend of traditional Indian herbs and spices for your daily wellness routine.",
    highlights: ["Traditional Herbs", "Easy to Prepare", "Convenient Daily Use"],
    link: "/products/detox-kadha",
    label: "HERBAL WELLNESS",
  },
  {
    id: "neem-powder",
    name: "Neem Leaves Powder",
    subtitle: "Nature's Traditional Goodness",
    price: 499, // Replace with actual selling price
    image: "/assets/neem2.jpeg",
    description:
      "Premium neem leaf powder inspired by traditional Ayurvedic practices.",
    highlights: ["Quality Neem Leaves", "Plant Based", "No Artificial Additives"],
    link: "/products/neem-powder",
    label: "NATURAL WELLNESS",
  },
];

export default function OurProducts() {
  const dispatch = useDispatch();

  const handleAddToCart = (product: (typeof products)[number]) => {
    if (product.price <= 0) return;

    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      })
    );
    toast.success(`${product.name} added to cart`);
  };

  return (
    <section className="py-10 px-5 bg-gradient-to-b from-white to-blue-50/60">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-8">
          <span className="text-teal-600 text-xs font-bold tracking-widest">
            DR BRC CLINIC
          </span>

          <h2 className="text-2xl md:text-4xl font-extrabold text-blue-950 mt-2">
            Our Wellness Products
          </h2>

          <p className="text-gray-600 text-sm mt-2">
            Discover nature-inspired products for your daily routine.
          </p>
        </div>

        {/* PRODUCT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* IMAGE */}
              <div className="relative h-52 md:h-60 bg-blue-50 overflow-hidden rounded-md border-b border-blue-700">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-fit p-3 group-hover:scale-105 transition-transform duration-500 rounded-md"
                />

                <span className="absolute top-3 left-3 bg-white text-blue-800 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider shadow-sm">
                  {product.label}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <p className="text-teal-600 text-xs font-semibold">
                  {product.subtitle}
                </p>

                <h3 className="text-xl font-bold text-blue-950 mt-1">
                  {product.name}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mt-2 min-h-[42px]">
                  {product.description}
                </p>

                {/* HIGHLIGHTS */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {product.highlights.map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-1 bg-teal-50 text-teal-800 px-2.5 py-1.5 rounded-lg text-[11px] font-medium"
                    >
                      <Check className="w-3 h-3" />
                      {item}
                    </span>
                  ))}
                </div>

                {/* PRICE */}
                {product.price > 0 && (
                  <p className="text-blue-950 font-bold text-lg mt-4">
                    ₹{product.price.toLocaleString("en-IN")} only
                  </p>
                )}

                {/* ACTION BUTTONS */}
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <Link
                    href={product.link}
                    className="flex items-center justify-center bg-blue-50 text-blue-800 border border-blue-200 py-3 rounded-xl text-xs sm:text-sm font-bold hover:bg-blue-100 transition"
                  >
                    Explore Product
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    disabled={product.price <= 0}
                    className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl text-xs sm:text-sm font-bold hover:bg-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM LINK */}
        <div className="text-center mt-7">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-blue-700 text-sm font-bold hover:text-teal-600 transition"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
