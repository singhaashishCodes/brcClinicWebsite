
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Therapies", href: "/therapies" },
    { name: "Products", href: "/products" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50 border-b border-blue-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-2">
        <div className="flex items-center justify-between h-20">

          {/* LEFT - IMAGE LOGO ONLY */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/assets/logo.png"
              alt="DR BRC CLINIC"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* CENTER - DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm font-semibold text-gray-600 hover:text-blue-600 transition duration-300 group py-2"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-600 rounded-full group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* RIGHT - APPOINTMENT BUTTON */}
          <div className="hidden lg:block shrink-0">
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg transition duration-300"
            >
              Book Appointment
              <span>→</span>
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-blue-900 text-3xl focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-5 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-700 font-semibold hover:text-blue-600 transition py-1"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/appointment"
              onClick={() => setMenuOpen(false)}
              className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              Book Appointment →
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
