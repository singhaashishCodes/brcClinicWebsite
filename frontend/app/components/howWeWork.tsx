
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: "📅",
    title: "Book an Appointment",
    description:
      "Get started by contacting our clinic and scheduling your consultation at a convenient time.",
  },
  {
    number: "02",
    icon: "🩺",
    title: "Doctor Consultation",
    description:
      "Discuss your health concerns, symptoms and medical history with our doctor.",
  },
  {
    number: "03",
    icon: "📋",
    title: "Personalized Guidance",
    description:
      "Receive professional medical advice, recommendations and a care plan suited to your needs.",
  },
  {
    number: "04",
    icon: "❤️",
    title: "Follow-up & Care",
    description:
      "Continue your healthcare journey with appropriate follow-ups and progress reviews.",
  },
];

export default function HowWeWork() {
  return (
    <section className="py-20 px-6 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <div className="text-center max-w-2xl mx-auto mb-16">

         <span className="inline-block bg-blue-500
            text-white px-5 py-2 rounded-full
            text-sm font-semibold tracking-wider">
            Our Process
          </span>

          <h2 className="text-3xl md:text-5xl
            font-bold text-blue-950 mt-4">
            How We Work
          </h2>

          <p className="text-gray-600 mt-5 text-lg">
            Your journey towards better health starts here.
            We make medical consultancy simple, transparent
            and patient-focused.
          </p>

        </div>

        {/* PROCESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-7">

          {steps.map((step, index) => (

            <div
              key={step.number}
              className="relative bg-blue-50/70
                rounded-2xl p-7 border border-blue-100
                hover:bg-white hover:shadow-xl
                hover:-translate-y-2
                transition-all duration-300 border-l-4 border-l-blue-600"
            >

              {/* STEP NUMBER */}
              <div className="flex items-center
                justify-between mb-7">

                <span className="text-4xl font-bold
                  text-blue-700">
                  {step.number}
                </span>

                <div className="w-14 h-14 bg-white
                  rounded-xl shadow-sm flex items-center
                  justify-center text-3xl">
                  {step.icon}
                </div>

              </div>

              {/* CONTENT */}
              <h3 className="text-xl font-bold
                text-blue-950 mb-3">
                {step.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>

              {/* BOTTOM LINE */}
              <div className="w-12 h-1 bg-blue-500
                rounded-full mt-6">
              </div>

            </div>

          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 bg-gradient-to-r
          from-blue-700 to-cyan-600 rounded-3xl
          p-8 md:p-12 text-center">

          <h3 className="text-2xl md:text-4xl
            font-bold text-white">
            Ready to Take the First Step?
          </h3>

          <p className="text-blue-100 mt-4 mb-7">
            Your health journey starts with a consultation.
            Let us help you make informed healthcare decisions.
          </p>

          <Link
            href="/appointment"
            className="inline-block bg-white
              text-blue-700 px-8 py-4 rounded-xl
              font-bold hover:bg-blue-50
              transition duration-300"
          >
            Book Your Consultation →
          </Link>

        </div>

      </div>
    </section>
  );
}
