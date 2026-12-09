
import Link from "next/link";

const testimonials = [
  {
    name: "Patient One",
    location: "Rewari",
    initial: "P",
    rating: 5,
    review:
      "The clinic provided a welcoming experience. The consultation was informative and the staff was supportive throughout.",
  },
  {
    name: "Patient Two",
    location: "Haryana",
    initial: "P",
    rating: 5,
    review:
      "I appreciated the time taken to understand my concerns and explain the available healthcare options.",
  },
  {
    name: "Patient Three",
    location: "Rewari",
    initial: "P",
    rating: 5,
    review:
      "The overall experience was professional and comfortable. I felt that my questions were heard and addressed.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <div className="text-center max-w-3xl
          mx-auto mb-14">

          <span className="text-teal-600
            font-bold tracking-widest text-sm">
            PATIENT TESTIMONIALS
          </span>

          <h2 className="text-3xl md:text-5xl
            font-bold text-blue-950 mt-4">
            What Our Patients Say
          </h2>

          <p className="text-gray-600 text-lg mt-5">
            We value every patient experience.
            Your feedback inspires us to keep
            improving our healthcare services.
          </p>

        </div>

        {/* TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2
          lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <div key={index}
              className="bg-slate-50 p-8 rounded-3xl
              border border-gray-100
              hover:shadow-xl hover:-translate-y-2
              transition-all duration-300">

              {/* QUOTE ICON */}
              <div className="text-5xl text-blue-200
                font-serif leading-none mb-5">
                "
              </div>

              {/* STARS */}
              <div className="flex gap-1 mb-5">
                {[...Array(item.rating)].map((_, i) => (
                  <span key={i}
                    className="text-yellow-400 text-xl">
                    ★
                  </span>
                ))}
              </div>

              {/* REVIEW */}
              <p className="text-gray-600 leading-relaxed
                min-h-[120px]">
                {item.review}
              </p>

              {/* PATIENT DETAILS */}
              <div className="flex items-center gap-4
                mt-7 pt-6 border-t border-gray-200">

                <div className="w-12 h-12 rounded-full
                  bg-blue-100 text-blue-700
                  flex items-center justify-center
                  font-bold text-xl">
                  {item.initial}
                </div>

                <div>
                  <h3 className="font-bold
                    text-blue-950">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {item.location}
                  </p>
                </div>

              </div>

            </div>

          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 text-center
          bg-gradient-to-r from-blue-950
          to-teal-700 rounded-3xl p-10 md:p-14">

          <h3 className="text-2xl md:text-4xl
            font-bold text-white">
            Your Health Journey Matters
          </h3>

          <p className="text-blue-100 mt-4
            max-w-xl mx-auto">
            Every patient deserves care, attention
            and guidance. Connect with DR BRC Clinic
            to begin your healthcare journey.
          </p>

          <Link href="/appointment"
            className="inline-block mt-8 bg-white
            text-blue-900 px-8 py-4 rounded-xl
            font-bold hover:bg-blue-50 transition">
            Book Your Consultation →
          </Link>

        </div>

      </div>
    </section>
  );
}
