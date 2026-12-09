
import Image from "next/image";
import Link from "next/link";

const therapies = [
  {
    title: "Ayurveda",
    description:
      "Traditional Ayurvedic wellness practices with personalized guidance.",
    image: "/assets/ayurveda.jpeg",
    slug: "ayurveda",
    number: "01",
  },
  {
    title: "Naturopathy",
    description:
      "Natural wellness through lifestyle, nutrition and healthy habits.",
    image: "/assets/naturalpathy.jpeg",
    slug: "naturopathy",
    number: "02",
  },
  {
    title: "DIP Diet",
    description:
      "A structured dietary approach focused on healthy food choices.",
    image: "/assets/diet.jpeg",
    slug: "dip-diet",
    number: "03",
  },
 {
  title: "GRAD Therapy",
  description: "Explore the GRAD approach and its diet and lifestyle components.",
  image: "/assets/grad.jpeg",
  slug: "grad-therapy",
  number: "04",
},
{
  title: "Zero Volt Therapy",
  description: "Learn about grounding, earthing and nature-based wellness practices.",
  image: "/assets/zerofolt.jpeg",
  slug: "zero-volt-therapy",
  number: "05",
},
{
  title: "Panchakarma",
  description: "Traditional Ayurvedic procedures under professional supervision.",
  image: "/assets/panchkarma.jpeg",
  slug: "panchakarma",
  number: "06",
},
{
  title: "Lower Leg Hot Water Immersion",
  description: "Explore a warm-water wellness practice focused on relaxation and comfort.",
  image: "/assets/grad.jpeg",
  slug: "lower-leg-hot-water",
  number: "07",
},
];

export default function TherapiesPage() {
  return (
    <main className="bg-white text-slate-800">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102D50] via-[#164C78] to-[#087F8C] px-6 py-20 md:py-28">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center text-white">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold tracking-[0.2em] text-cyan-200">
            DR BRC CLINIC
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Our Therapies &{" "}
            <span className="text-cyan-300">Wellness Approaches</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-blue-100 md:text-lg">
            Discover traditional and lifestyle-based wellness approaches
            designed around individual needs, with guidance from the DR BRC
            Clinic team.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="#explore-therapies"
              className="rounded-full bg-white px-8 py-4 font-bold text-[#102D50] transition hover:bg-cyan-100"
            >
              Explore Therapies ↓
            </Link>

            <Link
              href="/appointment"
              className="rounded-full border border-white/50 px-8 py-4 font-bold text-white transition hover:bg-white/10"
            >
              Book Consultation →
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-teal-700">
              Personalized Wellness
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#102D50] md:text-4xl">
              A Holistic Perspective Towards Healthy Living
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Every individual has different health needs and lifestyle
              requirements. At DR BRC Clinic, we aim to make healthcare
              guidance more accessible through personalized wellness
              approaches.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Explore our different therapies to understand their traditional
              principles, possible applications and the guidance available
              through our clinic.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-teal-100 p-8 md:p-12">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-200/40 blur-2xl" />

            <div className="relative text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl shadow-lg">
                🌿
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#102D50]">
                Your Health, Your Journey
              </h3>

              <p className="mx-auto mt-3 max-w-sm leading-7 text-slate-600">
                Understand your options and explore suitable wellness
                guidance based on your individual requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THERAPY CARDS */}
      <section
        id="explore-therapies"
        className="scroll-mt-24 bg-slate-50 px-6 py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-bold uppercase tracking-[0.2em] text-teal-700">
              Explore Our Approaches
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#102D50] md:text-4xl">
              Our Therapies
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Select a therapy to learn more about its principles and our
              clinic's approach.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {therapies.map((therapy) => (
              <Link
                key={therapy.slug}
                href={`/therapies/${therapy.slug}`}
                className="group block overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={therapy.image}
                    alt={therapy.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-blue-900 shadow">
                    {therapy.number}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-[#102D50] transition group-hover:text-teal-700">
                    {therapy.title}
                  </h3>

                  <p className="mt-3 min-h-[52px] text-sm leading-7 text-slate-500">
                    {therapy.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-sm font-bold text-teal-700">
                      Explore Therapy
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-lg text-blue-800 transition group-hover:translate-x-1 group-hover:bg-blue-700 group-hover:text-white">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-[#102D50] to-teal-800 px-6 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-bold uppercase tracking-[0.2em] text-cyan-300">
            Take The First Step
          </p>

          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
            Find the Right Wellness Approach
          </h2>

          <p className="mt-5 leading-8 text-blue-100">
            Every individual is different. Connect with our team to discuss
            your health concerns and explore suitable guidance.
          </p>

          <Link
            href="/appointment"
            className="mt-8 inline-flex rounded-full bg-white px-9 py-4 font-bold text-[#102D50] transition hover:bg-cyan-100"
          >
            Consult Our Clinic →
          </Link>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="px-6 py-7">
        <p className="mx-auto max-w-5xl text-center text-xs leading-6 text-slate-500">
          Information about therapies is provided for general educational
          purposes. Individual suitability should be assessed by an
          appropriately qualified healthcare professional. These approaches
          are not a substitute for necessary medical care. For emergencies,
          contact local emergency services or visit the nearest emergency
          department.
        </p>
      </section>
    </main>
  );
}
