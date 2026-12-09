
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    id: 1,
    title: "Virtual OPD",
    description: "Access healthcare guidance from the comfort of your home.",
    image: "/assets/virtualopd.jpeg",
    link: "/services/1",
    button: "Explore Virtual OPD",
  },
  {
    id: 2,
    title: "Consultation",
    description: "Get personalized consultation and expert healthcare guidance.",
    image: "/assets/consult.jpeg",
    link: "/services/2",
    button: "Book Consultation",
  },
  {
    id: 3,
    title: "Membership",
    description: "Become a member of DR BRC Clinic and access wellness programs.",
    image: "/assets/membership.jpeg",
    link: "/services/3",
    button: "Explore Membership",
  },
];

const steps = [
  {
    number: "01",
    title: "Book Your Consultation",
    description: "Choose your preferred consultation and contact our team.",
  },
  {
    number: "02",
    title: "Share Your Concerns",
    description: "Tell us about your health concerns and relevant history.",
  },
  {
    number: "03",
    title: "Connect Online",
    description: "Meet our healthcare professional through the agreed online method.",
  },
  {
    number: "04",
    title: "Get Guidance & Follow-up",
    description: "Receive appropriate guidance and discuss follow-up if required.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102D50] via-[#164C78] to-[#087F8C] px-6 py-24 text-white">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">
            DR BRC CLINIC
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Healthcare Guidance, <br />
            Wherever You Are.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
            Access online consultations, nutrition guidance and personalized
            wellness support without leaving your home.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/appointment"
              className="rounded-full bg-white px-8 py-4 font-semibold text-[#102D50] transition hover:bg-cyan-100"
            >
              Book Online Consultation →
            </Link>

            <Link
            href="https://wa.me/99929292292"
                target="_blank"
                rel="noopener noreferrer"
              className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Chat on WhatsApp →
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-widest text-teal-700">
              Our Services
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#102D50] md:text-4xl">
              Professional Guidance Made Convenient
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              At DR BRC Clinic, we aim to make healthcare guidance more
              accessible. Our online consultation services help you connect
              with our team, discuss your concerns and explore suitable
              wellness options from wherever you are.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Whether you need a consultation, dietary guidance or follow-up
              support, we are here to help you take informed steps towards
              better health.
            </p>
          </div>

          <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-teal-100 p-10">
            <div className="text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-white text-6xl shadow-lg">
                🩺
              </div>
              <h3 className="mt-6 text-2xl font-bold text-[#102D50]">
                Your Health, Our Priority
              </h3>
              <p className="mt-3 text-slate-600">
                Convenient consultations and personalized guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-teal-700">
              What We Offer
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102D50] md:text-4xl">
              Our Healthcare Services
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Choose the service that best suits your consultation and
              wellness needs.
            </p>
          </div>

         <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Link
            href={service.link}
            key={service.id}
            className="group block overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
          >
            {/* Clickable Image */}
            <div className="relative h-56 md:h-64 overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Clickable Content */}
            <div className="p-6">
              <h3 className="mb-2 text-2xl font-bold text-blue-950">
                {service.title}
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                {service.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
                {service.button}
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-teal-700">
              Simple Process
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102D50] md:text-4xl">
              How Online Consultation Works
            </h2>
            <p className="mt-4 text-slate-600">
              Four simple steps to connect with our team.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#102D50] text-xl font-bold text-white shadow-lg">
                  {step.number}
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#102D50]">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#102D50] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="font-semibold uppercase tracking-widest text-cyan-300">
            Take the First Step
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Ready to Book Your Online Consultation?
          </h2>
          <p className="mt-5 leading-8 text-blue-100">
            Connect with DR BRC Clinic and take the next step towards
            informed healthcare and wellness guidance.
          </p>

          <Link
            href="/appointment"
            className="mt-8 inline-flex rounded-full bg-white px-9 py-4 font-bold text-[#102D50] transition hover:bg-cyan-100"
          >
            Book an Appointment →
          </Link>
        </div>
      </section>

      <p className="mx-auto max-w-5xl px-6 py-8 text-center text-xs leading-6 text-slate-500">
        Online consultations are subject to professional assessment and
        availability. Online consultation may not be suitable for emergencies.
        For urgent medical emergencies, contact local emergency services or
        visit the nearest emergency department.
      </p>
    </main>
  );
}
