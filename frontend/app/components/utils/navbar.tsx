
"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import NavLink from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react";

function NavbarContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const cartItems = useSelector((state: { cart: { items: { quantity: number }[] } }) => state.cart.items );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Plans", href: "/plans" },
    { name: "Therapies", href: "/therapies" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50 border-b border-blue-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-2">
        <div className="flex items-center justify-between h-20">

          {/* LOGO */}
          <NavLink href="/" className="flex items-center shrink-0">
            <Image
              src="/assets/logo.png"
              alt="DR BRC CLINIC"
              width={180}
              height={60}
              priority
              className="h-10 w-auto object-contain"
            />
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative text-sm font-semibold transition duration-300 group py-2 ${
                  isActive(link.href) ? "text-blue-700" : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {link.name}

                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-blue-600 rounded-full transition-all duration-300 ${
                    isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </NavLink>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">

            {/* CART ICON */}
            <NavLink
              href="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative flex items-center justify-center text-blue-900 hover:text-blue-600 transition"
            >
              <ShoppingCart className="h-6 w-6" aria-hidden="true" />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-teal-600 text-white text-[10px] font-bold">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </NavLink>

            {/* APPOINTMENT */}
            <NavLink
              href="/services/1"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg transition duration-300"
            >
              Book Appointment
              <span>→</span>
            </NavLink>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="lg:hidden flex items-center gap-5">

            {/* MOBILE CART */}
            <NavLink
              href="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative flex items-center text-blue-900"
            >
              <ShoppingCart className="h-6 w-6" aria-hidden="true" />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-teal-600 text-white text-[10px] font-bold">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </NavLink>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-blue-900 text-3xl focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden border-t border-gray-100 py-5 space-y-4"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`inline-block font-semibold transition py-1 border-b-2 ${
                  isActive(link.href)
                    ? "text-blue-700 border-blue-600"
                    : "text-gray-700 border-transparent hover:text-blue-600"
                }`}
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              href="/cart"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between text-blue-800 font-semibold py-2"
            >
              Shopping Cart
              <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs">
                {cartCount} Items
              </span>
            </NavLink>

            <NavLink
              href="/plan"
              onClick={() => setMenuOpen(false)}
              className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              Book Appointment →
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<nav className="h-20 w-full bg-white" aria-hidden="true" />}>
      <NavbarContent />
    </Suspense>
  );
}
