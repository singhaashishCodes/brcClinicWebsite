import ServiceAppointmentButton from "@/app/components/utils/ServiceAppointmentButton";
import PlanPaymentButton from "@/app/components/utils/PlanPaymentButton";
import { carePlans } from "@/app/data/carePlans";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock3, Sparkles } from "lucide-react";
import { packageFeatures } from "@/app/plans/page";
import ProductCheckoutButton from "@/app/components/utils/ProductCheckoutButton";
import {
  services,
  homeSteps,
  consultationSteps,
  membershipBenefits,
} from "@/app/components/Constants/data";

export default async function ServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = services[id as keyof typeof services];

  if (!service) notFound();

  return (
    <main className="overflow-hidden bg-[#F6FAFC] text-slate-800">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#102D50] via-[#164C78] to-[#087F8C] text-white">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Link
              href="/services"
              className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-cyan-100 transition hover:text-white"
            >
              ← Back to Services
            </Link>

            <div className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-cyan-100 backdrop-blur">
              {service.tag}
            </div>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {service.title}
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-cyan-100 md:text-2xl">
              {service.subtitle}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-blue-100 md:text-lg">
              {service.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              {/* <ServiceAppointmentButton label={service.button} /> */}

              <Link
                href="https://wa.me/9256779372"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Chat on WhatsApp →
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-blue-100">
              <span>✓ Convenient Online Support</span>
              <span>✓ Guided Process</span>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-cyan-300/20 blur-2xl" />
            <div className="relative h-[320px] overflow-hidden rounded-[2rem] border border-white/20 shadow-2xl md:h-[460px]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-fit"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102D50]/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 1: VIRTUAL OPD */}
      {id === "1" && (
        <>
          <section className="px-6 py-20">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto mb-12 max-w-2xl text-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                  Personalized Care Plans
                </p>
                <h2 className="mt-3 text-3xl font-bold text-[#102D50] md:text-4xl">
                  Choose Your Monitoring Plan
                </h2>
                <p className="mt-4 leading-7 text-slate-500">
                  Select a plan based on your preferred monitoring duration.
                  Begin your personalized care journey from home.
                </p>
              </div>

              <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
                            <Sparkles size={13} className="mr-1 inline" />
                            RECOMMENDED
                          </span>
                        )}
                      </div>

                      <h3 className="mt-6 text-2xl font-extrabold text-[#102D50]">
                        {plan.name}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Personalized healthcare monitoring and clinical guidance
                        to support your wellness journey.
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
            </div>
          </section>

          <section className="bg-white px-6 ">
            <div className="mx-auto max-w-5xl">
              <div className="mb-14 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                  Your Care Journey
                </p>
                <h2 className="mt-1 text-3xl font-bold text-[#102D50] md:text-4xl">
                  How It Works
                </h2>
                <p className="mt-4 text-slate-500">
                  Five simple steps to get started with Dr. BRC Clinic@Home.
                </p>
              </div>

              <div className="relative space-y-2">
                {homeSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="group relative flex gap-5 rounded-2xl border border-slate-600 bg-[#F7FAFC] p-6 transition duration-300 hover:border-blue-600 hover:bg-white hover:shadow-lg hover:scale-105"
                  >
                    {/* Step Number */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-md">
                      {index + 1}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 pt-1">
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                        Step {index + 1}
                      </span>

                      <h3 className="mt-1 text-lg font-bold leading-7 text-[#102D50]">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-slate-700">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="px-6 py-20">
            <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#102D50] to-[#087F8C] px-8 py-14 text-center text-white shadow-xl md:px-16">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
                Your Health Journey Starts at Home
              </p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Take the First Step Today
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
                Begin your journey with personalized guidance, structured
                lifestyle management and support from the Dr. BRC Clinic@Home
                team.
              </p>
              <Link
                href="/plans"
                className="mt-8 inline-flex rounded-full bg-white px-9 py-4 font-bold text-[#102D50] transition hover:bg-cyan-100"
              >
                Register Now →
              </Link>
            </div>
          </section>
        </>
      )}

      {/* SERVICE 2: CONSULTATION */}
      {id === "2" && (
        <>
          <section className="bg-white px-6 py-4">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                  Easy Booking Process
                </p>
                <h2 className="mt-3 text-3xl font-bold text-[#102D50] md:text-4xl">
                  How to Book Your Consultation
                </h2>
                <p className="mt-4 text-slate-500">
                  Complete these four simple steps to get started.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {consultationSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="flex gap-5 rounded-3xl border border-blue-600 bg-[#F7FAFC] p-7 transition hover:border-blue-200 hover:shadow-lg"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#102D50] to-blue-600 text-lg font-bold text-white shadow-md">
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#102D50]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="px-6 py-2">
            <div className="mx-auto max-w-5xl rounded-[2rem] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-7 shadow-sm md:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                  !
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                    Please Read Carefully
                  </p>
                  <h2 className="text-2xl font-bold text-[#102D50]">
                    Important Information
                  </h2>
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <span className="font-bold text-amber-600">01</span>
                  <p className="leading-7 text-slate-700">
                    Consultation will be provided over a phone call
                    (Tele-Consultation).
                  </p>
                </div>

                <div className="flex gap-4">
                  <span className="font-bold text-amber-600">02</span>
                  <div>
                    <p className="leading-7 text-slate-700">
                      The consultation fee does not include a diet plan. Charges
                      for a customized diet plan will be extra.
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      (उपरोक्त परामर्श शुल्क में कोई आहार योजना शामिल नहीं है।
                      अनुकूलित आहार योजना के लिए शुल्क अतिरिक्त होगा।)
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="font-bold text-amber-600">03</span>
                  <div>
                    <p className="leading-7 text-slate-700">
                      If your payment is deducted but you are not redirected to
                      the DAM Form, please send your payment screenshot to
                      WhatsApp.
                    </p>
                    <a
                      href="https://wa.me/919256779372"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
                    >
                      WhatsApp: 9256779372 →
                    </a>
                    <p className="mt-2 text-sm leading-7 text-slate-500">
                      (यदि भुगतान कट जाता है लेकिन आपको DAM Form पर रीडायरेक्ट
                      नहीं किया जाता है, तो कृपया WhatsApp के माध्यम से अपना
                      भुगतान स्क्रीनशॉट 9256779372 पर भेजें। हम आपको DAM Form
                      भेज देंगे।)
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="font-bold text-amber-600">04</span>
                  <p className="leading-7 text-slate-700">
                    We do not provide emergency services. In case of a medical
                    emergency, please contact local emergency services or visit
                    the nearest emergency department.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-[#102D50] to-[#087F8C] px-6 py-16 text-center text-white">
            <h2 className="text-3xl font-bold md:text-4xl">
              Book Your Consultation Today!
            </h2>
            <p className="mt-4 text-blue-100">
              Get professional guidance for your health journey with Dr. BRC
              Clinic.
            </p>
            <p className="mt-5 text-3xl font-extrabold">₹299 Only</p>
            <div>
              <div className="mt-8 flex items-center justify-center gap-4 w-[200px] mx-auto">
                <ProductCheckoutButton
                  items={[
                    {
                      productId: "doctor-consultation",
                      quantity: 1,
                    },
                  ]}
                />
              </div>
            </div>
          </section>
        </>
      )}

      {/* SERVICE 3: HEALTH CLUB */}
      {id === "3" && (
        <>
          <section className="bg-white px-6 py-20">
            <div className="mx-auto max-w-6xl">
              <div className="mb-12 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                  Your Membership Benefits
                </p>
                <h2 className="mt-3 text-3xl font-bold text-[#102D50] md:text-4xl">
                  What You Get as a Member
                </h2>
                <p className="mt-4 text-slate-500">
                  Explore educational resources and activities included in your
                  membership.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {membershipBenefits.map((benefit, index) => (
                  <div
                    key={benefit}
                    className="group rounded-3xl border border-slate-600 bg-[#F7FAFC] border-l-4 border-l-blue-500 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl font-bold text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white border-2 ">
                      ✓
                    </div>
                    <p className="mt-5 text-base font-semibold leading-7 text-[#102D50]">
                      {benefit}
                    </p>
                    <p className="mt-3 text-xs font-bold tracking-widest text-blue-600">
                      BENEFIT 0{index + 1}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="px-6 py-2 bg-white">
            <div className="mx-auto max-w-md overflow-hidden rounded-[22px] border border-gray-800 bg-black px-5 py-6 text-white shadow-2xl">
              {/* Membership Header */}
              <div className="text-center">
                <span className="inline-block rounded-full bg-green-950/70 px-3 py-1 text-xs font-semibold text-green-500">
                  Individual Annual Plan
                </span>

                <h2 className="mt-3 text-2xl font-bold tracking-tight">
                  Premium Health Membership
                </h2>

                <p className="mt-2 text-3xl font-extrabold text-green-500">
                  ₹999
                </p>

                <p className="text-sm text-gray-400">/ year</p>

                <p className="mt-1 text-sm text-gray-400">
                  Only ₹999 for one person for 12 months
                </p>
              </div>

              <div className="my-6 border-t border-gray-800" />

              {/* Membership Benefits */}
              <div className="space-y-4 text-sm leading-6 text-gray-200">
                {[
                  "Unlimited acute-problem consultations",
                  "General diet recommendations",
                  "Personal circadian chart",
                  "Free health education e-books",
                  "Educational resources covering 150+ health conditions",
                  "Latest health education and updates",
                  "Health information learning techniques",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="mt-1 flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-green-500 text-[9px] font-bold text-black">
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="my-6 border-t border-gray-800" />

              {/* Important Disclaimer */}
              <div>
                <p className="text-sm font-bold leading-5 text-red-500">
                  Chronic disease treatment programmes are not included.
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  For personalised chronic-care assessment, choose Virtual OPD
                  at ₹6,500/month.
                </p>
              </div>

              {/* CTA Button */}
              <ProductCheckoutButton
                items={[
                  { productId: "premium-health-membership", quantity: 1 },
                ]}
                buttonLabel="Become a Member – ₹999"
              />
            </div>
          </section>
        </>
      )}
    </main>
  );
}
