
import React from "react";
import {
  FileText,
  ShieldCheck,
  CreditCard,
  Stethoscope,
  AlertTriangle,
  ClipboardList,
  Scale,
  LockKeyhole,
  RefreshCw,
  CheckCircle2,
  Mail,
  Phone,
  Globe,
  MapPin,
} from "lucide-react";

const termsSections = [
  {
    number: "01",
    title: "Scope of Services",
    icon: FileText,
    content: (
      <>
        <p>
          Dr. BRC Clinic@Home is an integrated healthcare initiative
          providing online and offline consultation and wellness guidance
          through trained WISE Experts and the core team of Ayurvedic and
          Allopathic doctors associated with Dr. Biswaroop Roy Chowdhury.
        </p>

        <p>Depending on the selected program, enrolled patients may receive:</p>

        <ul className="list-disc space-y-2 pl-6">
          <li>A personalised Circadian Chart.</li>
          <li>Virtual health monitoring for the selected duration.</li>
        </ul>

        <p>
          The initiative combines modern technology with natural healing
          approaches to provide personalised health guidance and support
          long-term wellness.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Registration & Payment Policy",
    icon: CreditCard,
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>
          A one-time, non-refundable registration fee is applicable for
          accessing the holistic treatment services.
        </li>
        <li>
          Payments must be made through the official Razorpay payment link
          or other authorised payment channels provided by Dr. BRC Clinics.
        </li>
        <li>
          Services will commence only after successful payment verification
          and confirmation.
        </li>
        <li>
          Registration and access to services are subject to the terms
          outlined in this document.
        </li>
      </ul>
    ),
  },
  {
    number: "03",
    title: "Emergency Support & Medical Assistance",
    icon: AlertTriangle,
    content: (
      <><p>
        The support provided through Dr. BRC Clinic@Home is not a substitute
        for hospital-based medical care, emergency treatment or intensive
        medical intervention.
      </p><p>
          In the event of a serious medical emergency, patients must
          immediately contact their nearest hospital or local emergency
          medical services rather than relying solely on online support.
        </p></>
    ),
  },
  {
    number: "04",
    title: "Treatment Approaches & Protocols",
    icon: Stethoscope,
    content: (
      <>
        <p>
          The program incorporates various natural, traditional and
          integrative healthcare approaches, which may include:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>D.I.P. Diet: Disciplined & Intelligent People’s Diet.</li>
          <li>Circadian Chart.</li>
          <li>Zero Volt Therapy.</li>
          <li>Ayurvedic Panchkarma Therapies.</li>
          <li>Other personalised and integrative healing approaches.</li>
        </ul>

        <p>
          The recommended treatment plan is designed according to the
          patient's individual health condition and requirements.
        </p>

        <p>
          Patients are expected to carefully follow the instructions and
          recommendations provided by their assigned expert for
          appropriate participation in the program.
        </p>
      </>
    ),
  },
  {
    number: "05",
    title: "Limitations of Services",
    icon: ClipboardList,
    content: (
      <ul className="list-disc space-y-2 pl-6">
        <li>
          Dr. BRC Clinic@Home does not promise or guarantee any particular
          medical outcome or recovery.
        </li>
        <li>
          Individual results may vary depending on health conditions,
          medical history, lifestyle and the extent to which the
          recommended guidance is followed.
        </li>
        <li>
          Therapies, remedies and medications should only be undertaken
          under appropriate expert guidance.
        </li>
        <li>
          The services primarily provide healthcare education,
          consultation and personalised guidance. They do not replace
          emergency medical services or intensive hospital-based treatment.
        </li>
      </ul>
    ),
  },
  {
    number: "06",
    title: "Disclaimer & Limitation of Liability",
    icon: Scale,
    content: (
      <>
        <p>
          Dr. Biswaroop Roy Chowdhury and the WISE Experts shall not be
          held responsible for adverse outcomes arising from circumstances
          such as:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            Failure to follow the prescribed health plan or instructions.
          </li>
          <li>
            Providing incomplete, inaccurate or misleading medical
            information.
          </li>
          <li>
            Using other treatments, medications or medical interventions
            without informing the assigned expert.
          </li>
        </ul>

        <p>
          Patients are responsible for providing accurate and complete
          information about their medical history, existing conditions,
          medications and ongoing treatments before participating in the
          program.
        </p>

        <p>
          This information is essential for the assigned expert to provide
          appropriate and informed guidance.
        </p>
      </>
    ),
  },
  {
    number: "07",
    title: "Privacy & Confidentiality",
    icon: LockKeyhole,
    content: (
      <>
        <p>
          Dr. BRC Clinic@Home respects the privacy of its patients and
          takes appropriate measures to protect the personal and medical
          information shared through its platform.
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            Patient information is used for purposes related to
            consultation, health assessment, treatment guidance and
            program monitoring.
          </li>
          <li>
            Personal and medical information will not be disclosed to
            unauthorised third parties without the patient's consent,
            except where disclosure is required under applicable law.
          </li>
          <li>
            Appropriate measures are taken to maintain the confidentiality
            and security of patient information.
          </li>
        </ul>
      </>
    ),
  },
  {
    number: "08",
    title: "Changes to Services & Policies",
    icon: RefreshCw,
    content: (
      <>
        <p>
          Dr. BRC Clinic@Home reserves the right to revise, update, modify
          or discontinue any part of its services, including treatment
          protocols, consultation schedules, program fees and other
          operational policies.
        </p>

        <p>
          Such changes may be implemented when considered necessary.
          Updated information will be published on the official website
          or communicated through authorised communication channels.
        </p>
      </>
    ),
  },
  {
    number: "09",
    title: "Governing Law & Legal Jurisdiction",
    icon: Scale,
    content: (
      <p>
        These Terms & Conditions shall be governed by the applicable laws
        of India.
        Any dispute, claim or legal proceeding arising in connection with
        the services provided under Dr. BRC Clinic@Home shall be subject
        to the jurisdiction of the competent courts.
      </p>
    ),
  },
  {
    number: "10",
    title: "Acceptance & Consent",
    icon: CheckCircle2,
    content: (
      <>
        <p>
          By completing the registration and payment process, you
          acknowledge and confirm that:
        </p>

        <ul className="list-disc space-y-2 pl-6">
          <li>
            You have read and understood these Terms & Conditions and
            agree to comply with them.
          </li>
          <li>
            Your participation in the Dr. BRC Clinic@Home program is
            voluntary.
          </li>
          <li>
            You consent to receiving consultation and health guidance
            from your assigned WISE Expert.
          </li>
          <li>
            You agree to provide accurate medical information and follow
            the guidance provided during your participation in the
            program.
          </li>
        </ul>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-emerald-400 px-5 py-20 text-white">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <ShieldCheck size={17} />
            Patient Portal Guidelines
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-5xl">
            Terms & Conditions
          </h1>

          <p className="max-w-2xl text-base leading-7 text-blue-50 md:text-lg">
            Please read these terms carefully before registering for or
            using the healthcare consultation and wellness services
            offered through Dr. BRC Clinic@Home.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-blue-100">
            <span>Dr. BRC Clinic@Home</span>
            <span>•</span>
            <span>Effective Date: 28-12-2026</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        {/* WELCOME */}
        <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-semibold text-slate-900">
            Welcome to Dr. BRC Clinic@Home
          </h2>

          <p className="leading-7 text-slate-600">
            Welcome to Dr. BRC Clinic@Home. These Terms & Conditions
            govern your registration, participation and use of the
            healthcare consultation and wellness services offered
            through our platform. By registering for or using our
            services, you agree to the following terms.
          </p>
        </div>

        {/* TERMS SECTIONS */}
        <div className="space-y-5">
          {termsSections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.number}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:border-blue-400 hover:shadow-md md:p-8"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={23} />
                  </div>

                  <div>
                    <span className="text-xs font-semibold tracking-widest text-blue-600">
                      SECTION {section.number}
                    </span>

                    <h2 className="text-lg font-bold text-slate-900 md:text-xl">
                      {section.title}
                    </h2>
                  </div>
                </div>

                <div className="space-y-4 text-sm leading-7 text-slate-600 md:text-base">
                  {section.content}
                </div>
              </article>
            );
          })}
        </div>

        {/* THANK YOU SECTION */}
        <section className="mt-10 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white md:p-10">
          <div className="mb-4 flex items-center gap-3">
            <CheckCircle2 size={28} className="shrink-0 text-emerald-400" />

            <h2 className="text-2xl font-bold md:text-3xl">
              Thank You for Choosing Dr. BRC Clinic@Home
            </h2>
          </div>

          <p className="text-sm leading-7 text-slate-300 md:text-base">
            Our aim is to support informed health decisions through
            personalised guidance, education and holistic wellness
            approaches.
          </p>

          {/* CONTACT INFORMATION */}
          <div className="mt-8 border-t border-slate-700 pt-7">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Get in Touch
            </span>

            <h3 className="mt-2 text-xl font-bold">
              Contact Information
            </h3>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-blue-400" size={20} />

                <div>
                  <p className="text-sm text-slate-400">Clinic</p>
                  <p className="font-medium">Dr. BRC Clinic@Home</p>
                  <p className="text-sm text-slate-300">Rewari, Haryana</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="mt-1 shrink-0 text-blue-400" size={20} />

                <div>
                  <p className="text-sm text-slate-400">Website</p>
                  <a
                    href="https://biswaroophealthcare.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-blue-400"
                  >
                    biswaroophealthcare.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 shrink-0 text-blue-400" size={20} />

                <div>
                  <p className="text-sm text-slate-400">Email Address</p>
                  <a
                    href="mailto:drbrcclinicrewari@gmail.com"
                    className="break-all font-medium hover:text-blue-400"
                  >
                    drbrcclinicrewari@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 shrink-0 text-blue-400" size={20} />

                <div>
                  <p className="text-sm text-slate-400">Phone / WhatsApp</p>
                  <a
                    href="https://wa.me/919256779372"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-blue-400"
                  >
                    +91 9256779372
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <div className="mt-10 border-t border-slate-200 pt-7 text-center">
          <p className="text-sm text-slate-500">
            © 2026 Dr. BRC Clinic@Home. All Rights Reserved.
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Rewari, Haryana, India
          </p>
        </div>
      </section>
    </main>
  );
}
