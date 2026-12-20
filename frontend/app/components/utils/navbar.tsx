
"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import {
  ShoppingCart,
  Menu,
  X,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";

function NavbarContent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const cartItems = useSelector(
    (state: { cart: { items: { quantity: number }[] } }) =>
      state.cart.items
  );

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
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-5">

        {/* MAIN NAVBAR */}
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">

          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center"
          >
            <Image
              src="/assets/logo.png"
              alt="Dr BRC Clinic"
              width={180}
              height={60}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`group relative whitespace-nowrap py-2 text-sm font-semibold transition ${
                  isActive(link.href)
                    ? "text-blue-700"
                    : "text-gray-600 hover:text-blue-700"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-blue-600 transition-all duration-300 ${
                    isActive(link.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-5 xl:flex">

            <Link
              href="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative text-blue-900 transition hover:text-teal-600"
            >
              <ShoppingCart className="h-6 w-6" />

              {cartCount > 0 && (
                <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            <Link
              href="/services/1"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-800 hover:shadow-lg"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* MOBILE / TABLET ACTIONS */}
          <div className="flex shrink-0 items-center gap-4 xl:hidden">

            {/* CART */}
            <Link
              href="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-blue-900 transition hover:bg-blue-50"
            >
              <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />

              {cartCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* MENU TOGGLE */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-900 transition hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE / TABLET MENU */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-gray-100 py-4 xl:hidden"
          >
            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    isActive(link.href)
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-50 hover:text-blue-700"
                  }`}
                >
                  {link.name}
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>
              ))}

              {/* MOBILE CART DETAILS */}
              <Link
                href="/cart"
                onClick={closeMenu}
                className="mt-2 flex items-center justify-between rounded-lg bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-800"
              >
                <span className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Shopping Cart
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold">
                  {cartCount} Items
                </span>
              </Link>

              {/* APPOINTMENT BUTTON */}
              <Link
                href="/services/1"
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-blue-800"
              >
                <CalendarCheck className="h-5 w-5" />
                Book Appointment
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <nav
          className="h-16 w-full bg-white sm:h-20"
          aria-hidden="true"
        />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}
