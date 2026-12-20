const teamMembers = [
  {
    name: "Dt. Sheetal",
    role: "Lead Healthcare Practitioner",
    location: "Dr. BRC Clinic@Home, Rewari, Haryana",
    experience: "7+ Years",
    initials: "DS",
    description:
      "Dt. Sheetal is an experienced holistic healthcare practitioner specializing in naturopathy, Ayurveda and lifestyle-based healthcare approaches. She leads Dr. BRC Clinic@Home, Rewari, Haryana, under the healthcare initiative of Dr. Biswaroop Roy Chowdhury.",
    highlights: [
      "NICE Network: Associated with an initiative that reported supporting over 50,000 patients during COVID-19 through holistic approaches, including the 3-Step Flu Diet and 3-Step Heat Protocols.",
      "Emergency Medicine Team (P.O.E.M.): Contributed to patient care through Postural Therapies, Ayurvedic Kadha and local applications, with involvement in supporting over 1,000 patients.",
      "Dr. BRC Clinic@Home: Guides patients through DIP Diet, Postural Therapies, Time as Medicine and Zero Volt Therapy, contributing to the care of over 1,000 patients.",
    ],
    education: [
      "Certified Nutritionist - Lincoln University, Malaysia",
      "Certificate in Integrated Medicine - Shridhar University, Jaipur",
      "Certified Pathologist - Professional experience at Civil Hospital, Bhiwadi, Government of Rajasthan",
    ],
  },
  {
    name: "Dt. Vandana Gupta",
    role: "Naturopathy Expert",
    location: "Holistic Wellness Practitioner",
    initials: "VG",
    description:
      "At Dr. BRC Clinic, Dt. Vandana Gupta is dedicated to promoting natural wellness through naturopathy and a holistic approach to health. She believes in supporting the body's natural healing processes through balanced nutrition, healthy lifestyle practices and personalised wellness guidance.",
    highlights: [
      "Understands each individual's health needs.",
      "Encourages sustainable lifestyle changes.",
      "Supports overall well-being through natural and holistic wellness practices.",
    ],
  },
];

export default function MeetOurTeam() {
  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-blue-600 font-bold tracking-widest text-sm">
            OUR HEALTHCARE TEAM
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-blue-950 mt-4">
            Meet Our Experts
          </h2>
          <p className="text-gray-600 mt-5 max-w-2xl mx-auto leading-relaxed">
            Experienced practitioners committed to providing thoughtful,
            personalized and holistic healthcare guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden"
            >
              <div className="p-8 md:p-10">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-7">
                  <div className="w-20 h-20 shrink-0 rounded-full bg-gradient-to-br from-blue-700 to-cyan-500 text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                    {member.initials}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-blue-950">
                      {member.name}
                    </h3>
                    <p className="text-blue-700 font-semibold mt-1">
                      {member.role}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {member.location}
                    </p>
                    {member.experience && (
                      <p className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
                        Professional Experience: {member.experience}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed">
                  {member.description}
                </p>

                {member.highlights && (
                  <div className="mt-7">
                    <h4 className="text-lg font-bold text-blue-950 mb-4">
                      Professional Experience &amp; Contributions
                    </h4>
                    <ul className="space-y-3">
                      {member.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-gray-600 text-sm leading-relaxed"
                        >
                          <span className="mt-1 w-5 h-5 shrink-0 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                            ✓
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {member.education && (
                  <div className="mt-7">
                    <h4 className="text-lg font-bold text-blue-950 mb-4">
                      Education &amp; Certifications
                    </h4>
                    <ul className="space-y-3">
                      {member.education.map((qualification) => (
                        <li
                          key={qualification}
                          className="flex gap-3 text-gray-600 text-sm leading-relaxed"
                        >
                          <span className="mt-1 w-5 h-5 shrink-0 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center text-xs font-bold">
                            ✓
                          </span>
                          <span>{qualification}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
