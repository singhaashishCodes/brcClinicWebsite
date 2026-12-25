"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MessageCircle } from "lucide-react";

const whatsappUrl =
  "https://wa.me/919256779372?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Dr.%20BRC%20Clinic.";

export default function FloatingWhatsApp() {
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  return (
    <div className="bg-dark-500">
      <div className="fixed inset-x-4 bottom-1 z-[60] flex gap-3 sm:hidden">
        <Link
          href="/plans"
          className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md bg-blue-700 px-3 text-center text-sm font-bold text-white shadow-lg transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
        >
          <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Book Consultation</span>
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Dr. BRC Clinic on WhatsApp"
          className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md bg-green-500 px-3 text-center text-sm font-bold text-white shadow-lg transition hover:bg-green-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Chat with Us</span>
        </a>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Dr. BRC Clinic on WhatsApp"
        className="fixed bottom-5 right-5 z-[60] hidden h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-105 hover:bg-green-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300 sm:flex"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </div>
  );
}
