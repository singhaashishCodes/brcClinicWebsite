
import Image from "next/image";
import Link from "next/link";
import MeetOurTeam from "../components/meetOurTeam";

const values = [
  {
    icon: "❤️",
    title: "Patient First",
    description:
      "We believe every patient deserves attention, respect and compassionate healthcare guidance.",
  },
  {
    icon: "🌿",
    title: "Holistic Approach",
    description:
      "We explore different wellness approaches while considering individual needs and circumstances.",
  },
  {
    icon: "🤝",
    title: "Trust & Care",
    description:
      "We aim to build lasting relationships through transparent communication and responsible care.",
  },
  {
    icon: "🎯",
    title: "Personalized Guidance",
    description:
      "We recognize that every individual has different healthcare needs and lifestyle requirements.",
  },
];

const approaches = [
  "Ayurveda",
  "Naturopathy",
  "DIP Diet",
  "GARD Therapy",
  "Zero Volt Therapy",
  "Panchakarma",
  "Living Water Therapy",
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      {/* WHO WE ARE */}
    <section className="px-6 py-20">
  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">

    {/* IMAGE */}
    <div className="relative">
      <div className="absolute inset-0 rotate-3 rounded-3xl bg-blue-100" />

      <div className="relative overflow-hidden rounded-3xl shadow-xl">
        <Image
          src="/assets/heroSection.jpeg"
          alt="Dr Biswaroop Roy Chowdhury (Dr BRC)"
          width={500}
          height={600}
          className="h-[350px] w-full object-contain md:h-[480px]"
        />
      </div>

      <div className="absolute -bottom-6 -right-3 rounded-2xl bg-blue-700 p-5 text-white shadow-xl md:-right-6">
        <p className="text-lg font-bold">DR. BRC</p>
        <p className="text-sm text-blue-100">
          Health Expert & Researcher
        </p>
      </div>
    </div>

    {/* TEXT */}
    <div className="mt-6 space-y-6 lg:mt-0">

      <span className="text-sm font-bold tracking-widest text-blue-600">
        MEET OUR FOUNDER
      </span>

      <h2 className="text-3xl font-bold leading-tight text-blue-950 md:text-5xl">
        Who is{" "}
        <span className="text-blue-600">
          Dr. BRC?
        </span>
      </h2>

      <p className="text-lg leading-relaxed text-gray-600">
        Dr Biswaroop Roy Chowdhury (Dr BRC) is a globally recognized
        health expert, author, and researcher known for his pioneering
        work in lifestyle disease reversal.
      </p>

      <p className="leading-relaxed text-gray-600">
        Holding a Ph.D. in Diabetes and Chronic Kidney Disease, he has
        dedicated his life to promoting natural, medicine-free healing
        through education and research.
      </p>

      <p className="leading-relaxed text-gray-600">
        He is the Founder of Dr BRC Clinics & Hospitals and has authored
        over 50+ books on health and wellness. As the Chief Editor of
        India Book of Records, Dr BRC continues to inspire millions
        toward his vision of:
      </p>

      {/* VISION */}
      <div className="rounded-xl border-l-4 border-blue-600 bg-blue-50 p-5">
        <p className="text-lg font-bold leading-relaxed text-blue-900">
          "Freedom from Drugs, Doctors & Diseases."
        </p>
      </div>

      <Link
        href="/plans"
        className="inline-flex items-center rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
      >
        Explore Our Care Plans →
      </Link>

    </div>
  </div>
</section>


      {/* MISSION & VISION */}
      <section className="py-10 px-6 bg-slate-50">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-blue-600
              font-bold tracking-widest text-sm">
              OUR PURPOSE
            </span>

            <h2 className="text-3xl md:text-5xl
              font-bold text-blue-950 mt-4">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid grid-cols-1
            md:grid-cols-2 gap-8">

            <div className="bg-white p-9 md:p-12
              rounded-3xl shadow-sm border
              border-blue-600">

              <div className="w-16 h-16 bg-blue-100
                rounded-2xl flex items-center
                justify-center text-3xl mb-7">
                🎯
              </div>

              <h3 className="text-2xl font-bold
                text-blue-950 mb-5">
                Our Mission
              </h3>

              <p className="text-gray-600
                leading-relaxed">
                Our mission is to provide thoughtful,
                patient-focused healthcare guidance
                through compassionate communication,
                individualized attention and responsible
                wellness support.
              </p>

            </div>

            <div className="bg-gradient-to-br
              from-blue-700 to-blue-700
              p-9 md:p-12 rounded-3xl shadow-sm">

              <div className="w-16 h-16 bg-white/20
                rounded-2xl flex items-center
                justify-center text-3xl mb-7">
                👁️
              </div>

              <h3 className="text-2xl font-bold
                text-white mb-5">
                Our Vision
              </h3>

              <p className="text-blue-50
                leading-relaxed">
                Our vision is to encourage healthier
                lifestyles, informed healthcare
                decisions and a more holistic
                understanding of individual wellness.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* OUR VALUES */}
      <section className=" px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <span className="text-blue-600
              font-bold tracking-widest text-sm">
              WHAT GUIDES US
            </span>

            <h2 className="text-3xl md:text-5xl
              font-bold text-blue-950 mt-4">
              Our Core Values
            </h2>

            <p className="text-gray-600 mt-5
              max-w-2xl mx-auto">
              The principles that shape our approach
              to patient care and wellness.
            </p>

          </div>

          <div className="grid grid-cols-1
            sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {values.map((value) => (

              <div key={value.title}
                className="bg-slate-50 p-8 rounded-2xl
                border border-blue-600
                hover:shadow-xl hover:-translate-y-2
                transition duration-300">

                <div className="w-16 h-16 bg-white
                  rounded-2xl shadow-sm flex
                  items-center justify-center
                  text-3xl mb-6">
                  {value.icon}
                </div>

                <h3 className="text-xl font-bold
                  text-blue-950 mb-3">
                  {value.title}
                </h3>

                <p className="text-gray-600
                  leading-relaxed text-sm">
                  {value.description}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* OUR APPROACHES */}
      <section className="py-20 px-6 bg-blue-50">

        <div className="max-w-7xl mx-auto
          grid grid-cols-1 lg:grid-cols-2
          gap-12 items-center">

          <div>

            <span className="text-blue-700
              font-bold tracking-widest text-sm">
              OUR WELLNESS APPROACHES
            </span>

            <h2 className="text-3xl md:text-5xl
              font-bold text-blue-950 mt-4">
              Exploring Different
              <span className="text-blue-600">
                {" "}Wellness Approaches
              </span>
            </h2>

            <p className="text-gray-600 mt-6
              leading-relaxed text-lg">
              We introduce a range of traditional,
              nutrition-focused and specialized
              wellness approaches. Their suitability
              is considered according to individual
              circumstances and professional assessment.
            </p>

            <Link href="/therapies"
              className="inline-block mt-8 bg-blue-700
              text-white px-7 py-4 rounded-xl
              font-semibold hover:bg-blue-800 transition">
              Explore Our Therapies →
            </Link>

          </div>

          <div className="bg-white rounded-3xl
            p-8 md:p-10 shadow-sm">

            <h3 className="text-2xl font-bold
              text-blue-950 mb-7">
              Our Treatment Approaches
            </h3>

            <div className="grid grid-cols-1
              sm:grid-cols-2 gap-5">

              {approaches.map((approach) => (
                <div key={approach}
                  className="flex items-center gap-3
                  text-gray-700 font-medium">

                  <span className="w-8 h-8
                    bg-blue-50 text-blue-600
                    rounded-full flex items-center
                    justify-center">
                    ✓
                  </span>

                  {approach}

                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      <MeetOurTeam />

      {/* WHY CHOOSE US */}
      <section className=" py-4 px-6 pb-8">

        <div className="max-w-7xl mx-auto
          text-center">

          <span className="text-blue-600
            font-bold tracking-widest text-sm">
            WHY CHOOSE US
          </span>

          <h2 className="text-3xl md:text-5xl
            font-bold text-blue-950 mt-4">
            A Patient-Centered Approach
          </h2>

          <p className="text-gray-600 max-w-2xl
            mx-auto mt-5 leading-relaxed">
            We aim to make every interaction
            comfortable, informative and focused
            on individual healthcare needs.
          </p>

          <div className="grid grid-cols-1
            md:grid-cols-3 gap-8 mt-14">

            {[
              {
                icon: "🤝",
                title: "Personal Attention",
                text: "We take time to understand your concerns and individual needs.",
              },
              {
                icon: "🌿",
                title: "Multiple Approaches",
                text: "We introduce different wellness approaches for informed consideration.",
              },
              {
                icon: "💙",
                title: "Ongoing Support",
                text: "We value communication, guidance and appropriate follow-up care.",
              },
            ].map((item) => (

              <div key={item.title}
                className="bg-white rounded-2xl
                border border-blue-600 shadow-sm
                p-8 hover:shadow-lg transition  hover:-translate-y-2 pb-2">

                <div className="text-5xl mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold
                  text-blue-950 mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600
                  leading-relaxed">
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

    </main>
  );
}
