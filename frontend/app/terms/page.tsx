
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  CreditCard,
  Copyright,
  Scale,
  RefreshCw,
  Mail,
  Phone,
  Globe,
  MapPin,
} from "lucide-react";

const termsSections = [
  {
    number: "01",
    title: "Services Provided",
    icon: FileText,
    content: (
      <>
        <p>
          Our patient portal offers educational resources, diet and lifestyle
          guidance, appointment coordination, communication facilities and
          tools to monitor your progress under the supervision of your
          assigned healthcare expert.
        </p>
        <p>
          The services provided through this platform are intended to support
          your healthcare journey and are not a replacement for emergency
          medical services. In case of a medical emergency, contact your
          nearest emergency service or healthcare facility immediately.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "User Accounts and Responsibilities",
    icon: ShieldCheck,
    content: (
      <>
        <p>
          While registering on the portal, you are required to provide
          correct and complete personal information.
        </p>
        <p>You are responsible for:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Maintaining the confidentiality of your account login credentials.</li>
          <li>Keeping your account information accurate and up to date.</li>
          <li>Ensuring that all activities performed through your account are authorized by you.</li>
        </ul>
        <p>
          Dr BRC Clinic@Home reserves the right to restrict or suspend
          accounts involved in misuse of the platform or violations of these
          Terms and Conditions.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Fees and Payments",
    icon: CreditCard,
    content: (
      <>
        <p>
          Any applicable membership charges, program fees or service costs
          will be communicated during registration or through your
          respective plan details.
        </p>
        <p>
          Where online payment facilities are available, transactions will
          be handled by authorized third-party payment service providers.
          Such transactions may also be governed by the respective
          provider's terms, conditions and policies.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "Intellectual Property Rights",
    icon: Copyright,
    content: (
      <>
        <p>
          All clinic-related branding, educational content, diet plans,
          materials and platform software available through the portal are
          the intellectual property of Dr BRC Clinic@Home and its
          respective owners.
        </p>
        <p>
          Users are permitted to access and use these materials solely for
          their personal healthcare journey and in accordance with the
          instructions provided by their assigned expert.
        </p>
        <p>
          Copying, distributing, reproducing or commercially using these
          materials without prior authorization is not permitted.
        </p>
      </>
    ),
  },
  {
    number: "05",
    title: "Limitation of Liability",
    icon: Scale,
    content: (
      <>
        <p>
          To the maximum extent permitted under applicable law, Dr BRC
          Clinic@Home shall not be responsible for any indirect, incidental
          or consequential damages arising from the use of or inability to
          access the patient portal.
        </p>
        <p>
          Healthcare-related decisions and treatment choices remain subject
          to discussion and consultation between the patient and their
          treating healthcare expert.
        </p>
      </>
    ),
  },
  {
    number: "06",
    title: "Changes to These Terms",
    icon: RefreshCw,
    content: (
      <>
        <p>
          Dr BRC Clinic@Home reserves the right to revise or update these
          Terms and Conditions whenever necessary.
        </p>
        <p>
          Any updates will be published on this page along with the revised
          effective date. Your continued use of the portal after such
          changes have been notified will indicate your acceptance of the
          updated terms.
        </p>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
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
            Please read these terms carefully before accessing or using
            Dr BRC Clinic@Home patient portal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-blue-100">
            <span>Dr BRC Clinic@Home</span>
            <span>•</span>
            <span>Rewari, Haryana</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-5xl px-5 py-12 md:py-16">
        <div className="mb-10 rounded-2xl border border-gray-800 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-semibold text-slate-900">
            Welcome to Dr BRC Clinic@Home
          </h2>
          <p className="leading-7 text-slate-600">
            Welcome to Dr BRC Clinic@Home, accessible through{" "}
            <a
              href="https://biswaroophealthcare.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-700 hover:underline"
            >
              biswaroophealthcare.com
            </a>
            . These Terms and Conditions govern your access to and use of
            our patient portal. By creating an account or using the
            platform, you acknowledge that you have read, understood and
            agreed to these terms.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-5">
          {termsSections.map((section) => {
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

        {/* Contact Section */}
        <section className="mt-10 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white md:p-10">
          <div className="mb-6">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Get in Touch
            </span>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              07. Contact Information
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              For questions, concerns or assistance regarding these Terms
              and Conditions, please contact us.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 shrink-0 text-blue-400" size={20} />
              <div>
                <p className="text-sm text-slate-400">Clinic</p>
                <p className="font-medium">Dr BRC Clinic@Home</p>
                <p className="text-sm text-slate-300">Rewari, Haryana</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="mt-1 shrink-0 text-blue-400" size={20} />
              <div>
                <p className="text-sm text-slate-400">Website</p>
                <a
                  href="https://biswaroophealthcare.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:text-blue-400"
                >
                  biswaroophealthcare.com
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
        </section>

        {/* Footer */}
        <div className="mt-10 border-t border-slate-200 pt-7 text-center">
          <p className="text-sm text-slate-500">
            © 2026 Dr BRC Clinic@Home. All Rights Reserved.
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Rewari, Haryana, India
          </p>
        </div>
      </section>
    </main>
  );
}
