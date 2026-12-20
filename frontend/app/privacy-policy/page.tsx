
import {
  ShieldCheck,
  UserRound,
  Database,
  LockKeyhole,
  UserCheck,
  Mail,
  Phone,
  Globe,
  Building2,
  HeartPulse,
} from "lucide-react";

const privacySections = [
  {
    number: "01",
    title: "Categories of Information We Gather",
    icon: UserRound,
    content: (
      <>
        <p>
          To deliver personalized healthcare services, we collect the
          following types of data:
        </p>

        <ul className="list-disc space-y-4 pl-6">
          <li>
            <strong className="text-slate-800">
              Registration & Profile Details:
            </strong>{" "}
            Your full name, contact number, email address, account
            credentials, and chosen clinic membership plan.
          </li>

          <li>
            <strong className="text-slate-800">
              Clinical & Wellness Data:
            </strong>{" "}
            Information you submit or that our care team documents during
            your care, including reported symptoms, vital signs, dietary
            logs, Prakriti evaluations, consultation records, and uploaded
            diagnostic or medical reports (which may be analyzed to
            generate health summaries).
          </li>

          <li>
            <strong className="text-slate-800">
              Technical & Interaction Data:
            </strong>{" "}
            Device identifiers, portal navigation activity, and customer
            support correspondence necessary to maintain platform
            functionality and enhance user experience.
          </li>
        </ul>
      </>
    ),
  },
  {
    number: "02",
    title: "Purpose of Data Usage",
    icon: Database,
    content: (
      <>
        <p>
          We process the information we collect strictly to:
        </p>

        <ul className="list-disc space-y-3 pl-6">
          <li>
            Deliver customized dietary regimens, medical consultations,
            appointment reminders, and seamless care coordination.
          </li>

          <li>
            Facilitate secure online billing and payment processing when
            digital payment options are utilized.
          </li>

          <li>
            Operate, troubleshoot, and upgrade the Biswaroop HealthCare
            patient portal and application.
          </li>

          <li>
            Fulfill statutory obligations and respond to valid legal
            requests from regulatory or government authorities.
          </li>
        </ul>

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
          <h3 className="mb-2 flex items-center gap-2 font-bold text-blue-800">
            <ShieldCheck size={19} />
            Strict Non-Sale Policy
          </h3>

          <p className="text-blue-900">
            We never sell, rent, or trade your personal or clinical
            information to third parties. Data access is limited
            exclusively to authorized clinic personnel, certified payment
            gateways (solely during active transactions), and trusted
            cloud infrastructure partners bound by strict data
            confidentiality agreements.
          </p>
        </div>
      </>
    ),
  },
  {
    number: "03",
    title: "Data Storage and Safeguards",
    icon: LockKeyhole,
    content: (
      <>
        <ul className="list-disc space-y-4 pl-6">
          <li>
            All patient records and personal data are hosted on encrypted,
            secure cloud servers supporting our digital healthcare
            infrastructure.
          </li>

          <li>
            Internal access to sensitive health records is strictly
            permission-based and limited to your assigned care team and
            authorized system administrators.
          </li>

          <li>
            While we implement industry-standard administrative and
            technical security protocols, please note that no digital
            storage system or online transmission can be guaranteed to
            be completely immune to security risks.
          </li>
        </ul>
      </>
    ),
  },
  {
    number: "04",
    title: "Your Privacy Rights and Preferences",
    icon: UserCheck,
    content: (
      <>
        <p>
          As a user of our platform, you retain control over your
          personal data and may reach out to us to:
        </p>

        <ul className="list-disc space-y-3 pl-6">
          <li>
            Update or rectify inaccurate or outdated account details.
          </li>

          <li>
            Inquire about or request clarification regarding how your
            personal and health records are managed.
          </li>

          <li>
            Opt out of receiving non-essential promotional updates or
            wellness newsletters.
          </li>
        </ul>

        <p className="mt-5">
          All requests are reviewed and fulfilled in compliance with
          applicable data protection regulations and clinical
          record-keeping standards.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-emerald-400 px-5 py-20 text-white">

        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/5" />

        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-5xl">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <ShieldCheck size={17} />
            Your Privacy Matters
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-5xl">
            Privacy Policy
          </h1>

          <p className="max-w-2xl text-base leading-7 text-blue-50 md:text-lg">
            Your privacy and the security of your personal and medical
            information are important to us. Learn how we collect,
            use and safeguard your information.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-blue-100">
            <span>Dr BRC Clinic@Home</span>
            <span>•</span>
            <span>Biswaroop HealthCare</span>
          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto max-w-5xl px-5 py-12 md:py-16">

        {/* INTRODUCTION */}
        <div className="mb-10 rounded-2xl border border-gray-800 bg-white p-6 shadow-sm md:p-8">

          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <HeartPulse size={24} />
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              Your Privacy, Our Responsibility
            </h2>
          </div>

          <p className="leading-7 text-slate-600">
            Dr BRC Clinic@Home ("we," "us," or "our"), operating through
            the digital healthcare platform Biswaroop HealthCare, values
            your privacy and is dedicated to safeguarding your personal
            and medical data. This Privacy Policy outlines how we gather,
            utilize, store, and protect your information whenever you
            create an account, log into our patient portal or mobile
            application, or interact with our healthcare team.
          </p>

        </div>

        {/* PRIVACY SECTIONS */}
        <div className="space-y-5">

          {privacySections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.number}
                className="rounded-2xl border border-gray-800 hover:border-blue-400  bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-8"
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

        {/* CONTACT INFORMATION */}
        <section className="mt-10 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white md:p-10">

          <div className="mb-7">

            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Privacy Support
            </span>

            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              05. How to Reach Us
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              If you have any questions about this Privacy Policy or wish
              to exercise your data rights, please get in touch with our
              team using the details below:
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2">

            {/* CLINIC */}
            <div className="flex items-start gap-3">
              <Building2 className="mt-1 shrink-0 text-blue-400" size={20} />

              <div>
                <p className="text-sm text-slate-400">
                  Clinic Name
                </p>

                <p className="font-medium">
                  Dr BRC Clinic@Home
                </p>
              </div>
            </div>

            {/* PLATFORM */}
            <div className="flex items-start gap-3">
              <Globe className="mt-1 shrink-0 text-blue-400" size={20} />

              <div>
                <p className="text-sm text-slate-400">
                  Platform
                </p>

                <p className="font-medium">
                  Biswaroop HealthCare
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-3">
              <Mail className="mt-1 shrink-0 text-blue-400" size={20} />

              <div>
                <p className="text-sm text-slate-400">
                  Support Email
                </p>

                <a
                  href="mailto:drbrcclinicrewari@gmail.com"
                  className="break-all font-medium hover:text-blue-400"
                >
                  drbrcclinicrewari@gmail.com
                </a>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-3">
              <Phone className="mt-1 shrink-0 text-blue-400" size={20} />

              <div>
                <p className="text-sm text-slate-400">
                  Phone Number
                </p>

                <a
                  href="tel:+919256779372"
                  className="font-medium hover:text-blue-400"
                >
                  9256779372
                </a>
              </div>
            </div>

          </div>

          <a
            href="https://wa.me/919256779372"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
          >
            Contact Our Team
            <Phone size={17} />
          </a>

        </section>

        {/* FOOTER */}
        <div className="mt-10 border-t border-slate-200 pt-7 text-center">

          <p className="text-sm text-slate-500">
            © 2026 Dr BRC Clinic@Home.
            All Rights Reserved.
          </p>

          <p className="mt-2 text-xs text-slate-400">
            Biswaroop HealthCare
          </p>

        </div>

      </section>
    </main>
  );
}
