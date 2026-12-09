
import Image from "next/image";
import Link from "next/link";

const therapies = [
  {
    title: "Ayurveda",
    slug: "ayurveda",
    description: "Traditional Ayurvedic wellness practices with personalized guidance.",
    image: "/assets/ayurveda.jpeg",
  },
  {
    title: "Naturopathy",
    slug: "naturopathy",
    description: "Natural wellness through lifestyle, nutrition and healthy habits.",
    image: "/assets/naturalpathy.jpeg",
  },
  {
    title: "DIP Diet",
    slug: "dip-diet",
    description: "A structured dietary approach focused on healthy food choices.",
    image: "/assets/diet.jpeg",
  },
  {
    title: "GARD Therapy",
    slug: "grad-therapy",
    description: "A specialized approach within our clinic's wellness program.",
    image: "/assets/grad.jpeg",
  },
  {
    title: "Zero Volt Therapy",
    slug: "zero-volt-therapy",
    description: "Explore specialized wellness approaches with professional guidance.",
    image: "/assets/zerofolt.jpeg",
  },
  {
    title: "Panchakarma",
    slug: "panchakarma",
    description: "Traditional Ayurvedic procedures under professional supervision.",
    image: "/assets/panchkarma.jpeg",
  },
];

export default function OurTherapies() {
  return (
    <section className="py-8 px-5 bg-slate-50">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide">
            OUR TREATMENT APPROACHES
          </span>

          <h2 className="text-2xl md:text-4xl font-bold text-blue-950 mt-3">
            Healing Through Natural
            <span className="text-blue-600"> & Holistic Therapies</span>
          </h2>

          <p className="text-gray-600 text-sm mt-3 leading-relaxed">
            Explore personalized wellness approaches at DR BRC Clinic,
            guided by professional consultation and individual needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
  {therapies.map((therapy) => (
    <Link
      key={therapy.slug}
      href={`/therapies/${therapy.slug}`}
      className="group block overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={therapy.image}
          alt={therapy.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-5">
        <h3 className="mb-2 text-xl font-bold text-blue-950 transition group-hover:text-teal-700">
          {therapy.title}
        </h3>

        <p className="text-sm leading-relaxed text-gray-600">
          {therapy.description}
        </p>

        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
          Explore Therapy
          <span className="transition-transform group-hover:translate-x-2">→</span>
        </span>
      </div>
    </Link>
  ))}
</div>

        {/* BOTTOM CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-950 to-teal-700 p-6 md:p-8 text-center">
          <h3 className="text-xl md:text-3xl font-bold text-white">
            Find the Right Wellness Approach
          </h3>

          <p className="text-blue-100 text-sm mt-2 max-w-xl mx-auto">
            Every individual is different. Consult our clinic to explore
            suitable wellness approaches for your needs.
          </p>

          <Link
            href="/appointment"
            className="inline-block mt-5 bg-white text-blue-900 px-6 py-3 rounded-lg font-bold text-sm hover:bg-teal-50 transition"
          >
            Consult Our Clinic →
          </Link>
        </div>

      </div>
    </section>
  );
}
