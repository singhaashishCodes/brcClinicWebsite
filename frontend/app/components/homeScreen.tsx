
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-hidden">

      <div className="max-w-7xl mx-auto px-5 lg:px-2 py-4 md:py-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-2">

          {/* BADGE */}
          <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold tracking-wide">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            YOUR PARTNER IN BETTER HEALTH
          </span>

          {/* MAIN HEADING */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-950 leading-[1.15] tracking-tight">
            Freedom from Drugs,
            <span className="block text-blue-600 mt-2">
            Doctors & Diseases.
            </span>
          </h1>

          {/* INTRODUCTION */}
          <p className="text-gray-600 text-base md:text-md leading-relaxed max-w-xl">
            At <strong className="text-blue-950">Dr BRC Clinic</strong>,
            we believe that the best place to heal is your home.
            Our approach focuses on lifestyle-based wellness,
            personalized guidance and natural healing practices
            to help you take charge of your health.
          </p>

          {/* DOCTOR INTRODUCTION CARD */}
          <div className="bg-white/80 border border-blue-100 border-l-4 border-l-blue-600 rounded-xl p-5 shadow-sm max-w-xl">

            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">
              Guided by
            </p>

            <h3 className="text-lg md:text-xl font-bold text-blue-950">
              Dr. Biswaroop Roy Chowdhury
            </h3>

            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
              Health Expert, Researcher & Author, known for his work
              in lifestyle disease reversal.
            </p>

            

          </div>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">

            <Link
              href="/services/1"
              className="inline-flex items-center justify-center gap-2 border-2 border-blue-400 bg-blue-600 text-white px-7 py-4 rounded-xl font-bold text-center hover:border-blue-600 hover:bg-blue-50 transition duration-300 hover:text-blue-600"            >
              Book Your Appointment
              <span>→</span>
            </Link>

            <Link
              href="https://wa.me/9256779372"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 border-2 border-blue-400 bg-white text-blue-700 px-7 py-4 rounded-xl font-bold text-center hover:border-blue-600 hover:bg-blue-50 transition duration-300"
            >
              Chat with Us on WhatsApp
              <span>↗</span>
            </Link>

          </div>

          {/* TRUST POINTS */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3 text-sm font-medium text-gray-600">

            <span className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-100 text-green-700 font-bold">✓</span>
              Personalized Guidance
            </span>

            <span className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-100 text-green-700 font-bold">✓</span>
              Patient-Centered Care
            </span>

            <span className="flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-100 text-green-700 font-bold">✓</span>
              Holistic Wellness Approach
            </span>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">

          <div className="absolute inset-0 bg-blue-200 rounded-[40px] rotate-3 scale-[0.95]"></div>

          <div className="relative overflow-hidden rounded-[40px] shadow-2xl">

            <Image
              src="/assets/heroSection.jpeg"
              alt="DR BRC Clinic"
              width={700}
              height={700}
              priority
              className="w-full h-[400px] md:h-[550px] object-cover"
            />

          </div>

          {/* FLOATING CARD */}
          <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 border border-blue-100">

            <div className="bg-blue-100 p-3 rounded-full">
              <span className="text-2xl">🩺</span>
            </div>

            <div>
              <h3 className="font-bold text-blue-950 text-sm md:text-base">
                Dr. Biswaroop Roy Chowdhury
              </h3>
              <p className="text-sm text-gray-600">
                Your Journey Towards Better Health
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
