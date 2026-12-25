import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from "lucide-react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import NavLink from "next/link";

const currentYear = 2026;

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Our Products", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

const therapies = [
  { name: "Ayurveda", href: "/therapies/ayurveda" },
  { name: "Naturopathy", href: "/therapies/naturopathy" },
  { name: "DIP Diet", href: "/therapies/dip-diet" },
  { name: "Panchakarma", href: "/therapies/panchakarma" },
  { name: "Zero Volt Therapy", href: "/therapies/zero-volt-therapy" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102D50] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        {/* MAIN FOOTER GRID */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-12"
        >
          {/* CLINIC DETAILS */}
          <div>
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

            <p
              className="text-blue-100/80 mt-6
              leading-relaxed text-sm"
            >
              Committed to providing patient-focused healthcare guidance and
              holistic wellness approaches with care, compassion and trust.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="flex gap-3 mt-7">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1UbPCUBMx1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaFacebookF className="w-5 h-5 text-white" />
              </a>

              {/* WhatsApp */}
              <a
                href="https://whatsapp.com/channel/0029VbEd2FFCXC3PnwGq6l15"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-green-500 transition"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-7">Quick Links</h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-blue-100/80
                    text-sm hover:text-teal-300
                    hover:translate-x-1 inline-flex items-center gap-1
                    transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* THERAPIES */}
          <div>
            <h3 className="text-lg font-bold mb-7">Our Therapies</h3>

            <ul className="space-y-4">
              {therapies.map((therapy) => (
                <li key={therapy.name}>
                  <Link
                    href={therapy.href}
                    className="text-blue-100/80
                    text-sm hover:text-teal-300
                    hover:translate-x-1 inline-flex items-center gap-1
                    transition"
                  >
                    <ChevronRight className="w-4 h-4" />
                    {therapy.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT DETAILS */}
          <div>
            <h3 className="text-lg font-bold mb-7">Contact Us</h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="text-teal-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>

                <div>
                  <h4 className="font-semibold text-sm">Our Location</h4>

                  <p
                    className="text-blue-100/80
                    text-sm mt-1"
                  >
                    Dharuhera, Rewari, Haryana, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-teal-300 shrink-0">
                  <Phone className="w-5 h-5" />
                </span>

                <div>
                  <h4 className="font-semibold text-sm">Phone Number</h4>

                  <p
                    className="text-blue-100/80
                    text-sm mt-1"
                  >
                    92567 79372
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-teal-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </span>

                <div>
                  <h4 className="font-semibold text-sm">Email Address</h4>

                  <p
                    className="text-blue-100/80
                    text-sm mt-1 break-all"
                  >
                    drbrcclinicrewari@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-block mt-8 bg-teal-500
              text-white px-6 py-3 rounded-lg
              font-semibold text-sm
              hover:bg-teal-600 transition inline-flex items-center gap-2"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="border-t border-white/15
          mt-14 pt-7 flex flex-col md:flex-row
          justify-between items-center gap-5"
        >
          <p
            className="text-blue-100/70 text-sm
            text-center"
          >
            © {currentYear} DR BRC Clinic. All Rights Reserved.
          </p>

          <div
            className="flex flex-wrap
            justify-center gap-6 text-sm"
          >
            <Link
              href="/privacy-policy"
              className="text-blue-100/70
              hover:text-teal-300 transition"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-blue-100/70
              hover:text-teal-300 transition"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/return-refund-policy"
              className="text-blue-100/70
              hover:text-blue-400 transition"
            >
              Return & Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
