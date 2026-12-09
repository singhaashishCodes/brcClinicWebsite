
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Virtual OPD",
    description:
      "Access healthcare guidance from the comfort of your home through our virtual OPD. Connect with our healthcare team and receive personalized support for your health concerns.",
    image: "/assets/virtualopd.jpeg",
    link: "/services/1",
    button: "Explore Virtual OPD",
  },
   {
    title: "Consultation",
    description:
      "Get personalized consultation and expert guidance based on your health history, lifestyle and individual healthcare needs.",
    image: "/assets/consult.jpeg",
    link: "/services/2",
    button: "Book Consultation",
  },
  {
    title: "Membership",
    description:
      "Become a member of DR BRC Clinic and stay connected with our wellness programs, health guidance and dedicated patient support.",
    image: "/assets/membership.jpeg",
    link: "/services/3",
    button: "Explore Membership",
  },
 
];

export default function OurServices() {
  return (
    <section className="py-12 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-block bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wider">
            WHAT WE OFFER
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-blue-950 mt-5 leading-tight">
            Our Healthcare
            <span className="text-blue-600">
              {" "}Services
            </span>
          </h2>

          <p className="text-gray-600 mt-5 text-lg leading-relaxed">
            Explore our healthcare services designed to provide
            convenient access, personalized guidance and continuous
            support throughout your wellness journey.
          </p>

        </div>

        {/* SERVICES GRID */}
     <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
  {services.map((service) => (
    <Link
      href={service.link}
      key={service.link}
      className="group block overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
    >
      {/* Clickable Image */}
      <div className="relative h-56 md:h-64 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Clickable Content */}
      <div className="p-6">
        <h3 className="mb-2 text-2xl font-bold text-blue-950">
          {service.title}
        </h3>

        <p className="text-sm leading-relaxed text-gray-600">
          {service.description}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
          {service.button}
          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </span>
      </div>
    </Link>
  ))}
</div>
      </div>
    </section>
  );
}
