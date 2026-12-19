
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  Video,
  Headphones,
  ClipboardList,
  Salad,
  Sun,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import PlanPaymentButton from "@/app/components/utils/PlanPaymentButton";
import { carePlans } from "@/app/data/carePlans";

export const metadata: Metadata = {
  title: "Care Plans | Dr. BRC Clinic",
  description:
    "Explore Dr. BRC Clinic@Home personalized online treatment and monitoring plans. Get expert consultations, personalized diet plans and follow-up support.",
};

const packageFeatures = [
  {
    title: "Preliminary Video Consultation",
    description: "With a qualified doctor",
    icon: Video,
  },
  {
    title: "Personalised Audio Guidance",
    description: "From Dr BRC Clinicians",
    icon: Headphones,
  },
  {
    title: "Individualised Treatment Protocol",
    description: "Designed according to your health needs",
    icon: ClipboardList,
  },
  {
    title: "Personalised Diet Plan",
    description: "Tailored to your wellness requirements",
    icon: Salad,
  },
  {
    title: "Circadian Rhythm Chart",
    description: "For a structured daily routine",
    icon: Sun,
  },
  {
    title: "1-Month Follow-up Support",
    description: "Ongoing guidance and monitoring",
    icon: HeartHandshake,
  },
];

export default function PlansPage() {
  return (
    <main className="min-h-screen bg-[#F6FAFC] text-slate-800">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102D50] via-[#164C78] to-[#087F8C] px-6 py-20 text-white md:py-24">

        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-300/10 blur-2xl" />

        <div className="relative mx-auto max-w-7xl">

          <Link
            href="/services/1"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-100 transition hover:text-white"
          >
            ← Dr. BRC Clinic@Home
          </Link>

          <div className="mt-10 max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <Sparkles size={16} />
              Personalized Online Healthcare
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Choose Your
              <span className="block text-cyan-300">
                Monitoring Plan
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
              Begin your personalized healthcare journey with expert
              consultations, individualized treatment protocols,
              personalized diet plans and continuous guidance from
              the Dr BRC clinical team.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-cyan-100">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} />
                Expert Guidance
              </span>

              <span className="flex items-center gap-2">
                <HeartHandshake size={18} />
                Personalized Care
              </span>

              <span className="flex items-center gap-2">
                <Clock3 size={18} />
                Ongoing Support
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* ONLINE TREATMENT PACKAGE */}
      <section className="px-6 pt-16 md:pt-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              What's Included
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#102D50] md:text-4xl">
              Online Treatment Package Includes
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 md:text-base">
              Every monitoring plan comes with a comprehensive package
              designed to provide personalized healthcare guidance
              and ongoing support.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {packageFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <span className="text-xs font-bold text-teal-600">
                        0{index + 1}
                      </span>
                      <CheckCircle2
                        size={15}
                        className="text-teal-500"
                      />
                    </div>

                    <h3 className="font-bold text-[#102D50]">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {feature.description}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CARE PLANS */}
      <section className="px-6 py-16 md:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
              Find Your Perfect Plan
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#102D50] md:text-4xl">
              Explore Our Care Plans
            </h2>

            <p className="mt-4 text-sm text-slate-500 md:text-base">
              Select a monitoring plan that suits your healthcare needs.
            </p>

          </div>

          <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {carePlans.map((plan) => (
              <article
                key={plan.planId}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  plan.featured
                    ? "border-blue-500 shadow-blue-100/70 ring-2 ring-blue-500/20"
                    : "border-slate-200"
                }`}
              >

                {/* TOP ACCENT */}
                <div
                  className={`h-2 w-full ${
                    plan.featured
                      ? "bg-gradient-to-r from-blue-600 to-teal-500"
                      : "bg-gradient-to-r from-[#164C78] to-[#087F8C]"
                  }`}
                />

                <div className="flex flex-1 flex-col p-7">

                  {/* PLAN HEADER */}
                  <div className="flex items-start justify-between gap-3">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                      <Clock3 size={27} />
                    </div>

                    {plan.featured && (
                      <span className="rounded-full bg-blue-600 px-4 py-2 text-xs font-bold tracking-wide text-white shadow-sm">
                        <Sparkles
                          size={13}
                          className="mr-1 inline"
                        />
                        RECOMMENDED
                      </span>
                    )}

                  </div>

                  <h3 className="mt-6 text-2xl font-extrabold text-[#102D50]">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Personalized healthcare monitoring and clinical
                    guidance to support your wellness journey.
                  </p>

                  {/* DURATION */}
                  <div className="mt-6 rounded-2xl bg-[#F1F7FB] border border-red-600  p-4">

                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Monitoring Duration
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-lg font-bold text-[#164C78]">
                      <Clock3 size={19} />
                      {plan.duration}
                    </p>

                  </div>

                  {/* PRICE */}
                  <div className="mt-7">

                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Plan Investment
                    </p>

                    <p className="mt-2 text-4xl font-extrabold tracking-tight text-blue-700">
                      {plan.price}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      For your selected monitoring plan
                    </p>

                  </div>

                  {/* FEATURES */}
                  <div className="my-7 border-t border-slate-100" />

                  <div className="flex-1">

                    <h4 className="mb-5 text-sm font-bold text-[#102D50]">
                      Package Benefits
                    </h4>

                    <ul className="space-y-4">

                      {packageFeatures.map((feature) => (
                        <li
                          key={feature.title}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-teal-600"
                          />

                          <span className="text-sm leading-5 text-slate-600">
                            {feature.title}
                          </span>

                        </li>
                      ))}

                    </ul>

                  </div>

                  {/* PAYMENT BUTTON */}
                  <div className="mt-8">

                    <PlanPaymentButton
                      planId={plan.planId}
                      planName={plan.name}
                      planPrice={plan.price}
                      featured={Boolean(plan.featured)}
                    />

                  </div>

                  <p className="mt-4 text-center text-xs text-slate-400">
                    Secure registration and payment
                  </p>

                </div>

              </article>
            ))}

          </div>

          {/* WHATSAPP SUPPORT */}
          <div className="mt-12 rounded-3xl border border-teal-100 bg-gradient-to-r from-teal-50 to-blue-50 p-7 text-center md:p-10">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm">
              <HeartHandshake size={28} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#102D50] md:text-2xl">
              Need Help Choosing Your Care Plan?
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
              Our team is here to help you understand the monitoring
              plans and guide you towards the right option.
            </p>

            <a
              href="https://wa.me/919256779372"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#066875] hover:shadow-lg"
            >
              Chat With Our Team
              <ArrowRight size={18} />
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}
