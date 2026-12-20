
import {
  CalendarCheck,
  XCircle,
  RefreshCw,
  PackageCheck,
  ClipboardList,
  CreditCard,
  Truck,
  Mail,
  Phone,
  Globe,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Services (Tele-Consultations and Treatment Plans)",
    icon: CalendarCheck,
    content: (
      <>
        <h3 className="font-semibold text-slate-800">
          Non-Refundable Services
        </h3>
        <p>
          Once a tele-consultation has been successfully completed or a
          personalized treatment plan has been shared with the patient,
          the service will not be eligible for a refund. This also applies
          to customized diet plans and Ayurvedic remedies prepared
          according to the patient's health details.
        </p>

        <h3 className="mt-5 font-semibold text-slate-800">
          Cancellations
        </h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            If a cancellation request is received at least 24 hours before
            the scheduled tele-consultation, the patient will be eligible
            for a full refund.
          </li>
        </ul>

        <h3 className="mt-5 font-semibold text-slate-800">
          Rescheduling
        </h3>
        <p>
          Patients can request to change their consultation date or time
          without any additional charge, provided the request is submitted
          at least 24 hours before the scheduled appointment.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "Products (Ayurvedic Herbs and Supplements)",
    icon: PackageCheck,
    content: (
      <>
        <h3 className="font-semibold text-slate-800">
          Return Eligibility
        </h3>
        <p>
          Products purchased through our platform may be considered for
          return or replacement only in the following situations:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>The product is delivered in a damaged or defective condition.</li>
          <li>A product different from the one ordered has been delivered.</li>
        </ul>

        <h3 className="mt-5 font-semibold text-slate-800">
          Return Request Period
        </h3>
        <p>
          Customers must notify us of any eligible return or replacement
          request within 2 days from the date of product delivery.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Return and Refund Request Process",
    icon: ClipboardList,
    content: (
      <>
        <p>
          To submit a return or refund request, please follow these steps:
        </p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>
            Get in touch with our support team through{" "}
            <a
              href="mailto:drbrcclinicrewari@gmail.com"
              className="font-medium text-blue-700 hover:underline"
            >
              drbrcclinicrewari@gmail.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+919256779372"
              className="font-medium text-blue-700 hover:underline"
            >
              +91 92567 79372
            </a>{" "}
            within the applicable request period.
          </li>
          <li>
            Share your order information, payment proof, and clear
            photographs of the product, wherever required.
          </li>
          <li>
            After reviewing and approving the request, our team will guide
            you through the further return procedure, if applicable.
          </li>
        </ol>
      </>
    ),
  },
  {
    number: "04",
    title: "Refund Procedure",
    icon: CreditCard,
    content: (
      <>
        <h3 className="font-semibold text-slate-800">
          Refund Method
        </h3>
        <p>
          Once approved, the refund will be credited through the original
          mode of payment, wherever possible.
        </p>

        <h3 className="mt-5 font-semibold text-slate-800">
          Refund Timeline
        </h3>
        <p>
          Eligible product refunds will generally be processed within
          7–10 business days after the returned item has been received and
          inspected by our team.
        </p>

        <h3 className="mt-5 font-semibold text-slate-800">
          Shipping and Handling Charges
        </h3>
        <p>
          Shipping and handling costs, if applicable, will generally not
          be refunded. However, these charges may be reimbursed when the
          return is caused by an error from our side, such as delivery of
          a damaged, defective, or incorrect product.
        </p>
      </>
    ),
  },
];

export default function ReturnRefundPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-800 via-blue-700 to-emerald-400 px-5 py-20 text-white">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-5xl ">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <ShieldCheck size={17} />
            Customer Support & Guidelines
          </div>

          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-5xl">
            Return, Refund and Cancellation Policy
          </h1>

          <p className="max-w-2xl text-base leading-7 text-blue-50 md:text-lg">
            Please review our policy for consultation cancellations,
            rescheduling, product returns and refunds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-blue-100">
            <span>Dr BRC Clinic@Home</span>
            <span>•</span>
            <span>Rewari, Haryana</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-5xl px-5 py-12 md:py-16 ">
        <div className="mb-10 rounded-2xl border border-gray-800 bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-semibold text-slate-900">
            Our Return & Refund Policy
          </h2>
          <p className="leading-7 text-slate-600">
            At Dr BRC Clinic@Home, we aim to provide reliable healthcare
            services and quality products. This policy explains the
            conditions and procedures applicable to cancellations,
            rescheduling, returns and refunds.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                key={section.number}
                className="rounded-2xl  bg-white p-6 shadow-sm transition-shadow border border-gray-800 hover:shadow-md md:p-8  hover:border-blue-400"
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

        {/* Contact Information */}
        <section className="mt-10 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white md:p-10">
          <div className="mb-6">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              We're Here to Help
            </span>

            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              05. Contact Information
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              For any clarification or assistance regarding cancellations,
              product returns, or refunds, you may reach out to us through
              the following channels:
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 shrink-0 text-blue-400" size={20} />
              <div>
                <p className="text-sm text-slate-400">Clinic</p>
                <p className="font-medium">Dr BRC Clinic@Home – Rewari</p>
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
                  +91 92567 79372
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
            Contact Support <Phone size={17} />
          </a>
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
