
import Link from "next/link";

const currentYear = new Date().getFullYear();

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Doctors", href: "/doctors" },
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
  { name: "Living Water Therapy", href: "/therapies/living-water-therapy" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102D50] text-white">

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-12">

          {/* CLINIC DETAILS */}
          <div>

            <Link href="/" className="flex items-center gap-3">

              <div className="w-14 h-14 bg-white
                rounded-xl flex items-center
                justify-center text-blue-700
                font-bold text-xl">
                BRC
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  DR BRC CLINIC
                </h2>

                <p className="text-blue-200 text-xs">
                  Your Health, Our Priority
                </p>
              </div>

            </Link>

            <p className="text-blue-100/80 mt-6
              leading-relaxed text-sm">
              Committed to providing patient-focused
              healthcare guidance and holistic wellness
              approaches with care, compassion and trust.
            </p>

            {/* SOCIAL MEDIA */}
            <div className="flex gap-3 mt-7">

              <a href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-white/10
                rounded-lg flex items-center
                justify-center hover:bg-teal-500
                transition">
                f
              </a>

              <a href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-white/10
                rounded-lg flex items-center
                justify-center hover:bg-teal-500
                transition">
                ◎
              </a>

              <a href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 bg-white/10
                rounded-lg flex items-center
                justify-center hover:bg-teal-500
                transition">
                ▶
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="text-lg font-bold mb-7">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}
                    className="text-blue-100/80
                    text-sm hover:text-teal-300
                    hover:translate-x-1 inline-block
                    transition">
                    → {link.name}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* THERAPIES */}
          <div>

            <h3 className="text-lg font-bold mb-7">
              Our Therapies
            </h3>

            <ul className="space-y-4">

              {therapies.map((therapy) => (
                <li key={therapy.name}>
                  <Link href={therapy.href}
                    className="text-blue-100/80
                    text-sm hover:text-teal-300
                    hover:translate-x-1 inline-block
                    transition">
                    → {therapy.name}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* CONTACT DETAILS */}
          <div>

            <h3 className="text-lg font-bold mb-7">
              Contact Us
            </h3>

            <div className="space-y-6">

              <div className="flex gap-4">
                <span className="text-teal-300 text-xl">
                  📍
                </span>

                <div>
                  <h4 className="font-semibold text-sm">
                    Our Location
                  </h4>

                  <p className="text-blue-100/80
                    text-sm mt-1">
                    Rewari, Haryana, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-teal-300 text-xl">
                  📞
                </span>

                <div>
                  <h4 className="font-semibold text-sm">
                    Phone Number
                  </h4>

                  <p className="text-blue-100/80
                    text-sm mt-1">
                    Add your clinic phone number
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-teal-300 text-xl">
                  ✉️
                </span>

                <div>
                  <h4 className="font-semibold text-sm">
                    Email Address
                  </h4>

                  <p className="text-blue-100/80
                    text-sm mt-1 break-all">
                    Add your clinic email
                  </p>
                </div>
              </div>

            </div>

            <Link href="/appointment"
              className="inline-block mt-8 bg-teal-500
              text-white px-6 py-3 rounded-lg
              font-semibold text-sm
              hover:bg-teal-600 transition">
              Book Appointment →
            </Link>

          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-white/15
          mt-14 pt-7 flex flex-col md:flex-row
          justify-between items-center gap-5">

          <p className="text-blue-100/70 text-sm
            text-center">
            © {currentYear} DR BRC Clinic.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap
            justify-center gap-6 text-sm">

            <Link href="/privacy-policy"
              className="text-blue-100/70
              hover:text-teal-300 transition">
              Privacy Policy
            </Link>

            <Link href="/terms"
              className="text-blue-100/70
              hover:text-teal-300 transition">
              Terms & Conditions
            </Link>

            <Link href="/disclaimer"
              className="text-blue-100/70
              hover:text-teal-300 transition">
              Disclaimer
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
