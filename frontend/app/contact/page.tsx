
export default function Contact() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex flex-col justify-center px-5 py-6">

     
{/* PREMIUM PAGE HEADER */}
<div className="text-center mb-1">

  <div className="flex items-center justify-center gap-2">
    <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
    <span className="text-blue-600 text-xs font-bold tracking-[0.25em] uppercase">
      DR BRC CLINIC
    </span>
    <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
  </div>

  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-blue-950">
    Let's Start a
    <span className="text-blue-600"> Conversation</span>
  </h1>

  <p className="text-gray-600 text-sm md:text-base mt-3 max-w-xl mx-auto leading-relaxed">
    We're here to listen, assist and guide you.
    Connect with our team for any questions or assistance.
  </p>

</div>


      <div className="max-w-5xl w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-5">

        {/* LEFT SIDE */}
        <div className="md:col-span-2 bg-gradient-to-br from-blue-800 to-blue-600 text-white p-6">

          <h2 className="text-xl font-bold mb-2">
            Contact Information
          </h2>

          <p className="text-blue-100 text-sm mb-7">
            Reach out to us for any assistance.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">📞</span>
              <div>
                <p className="text-xs text-blue-200">Phone</p>
                <p className="text-sm font-semibold">+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">✉️</span>
              <div>
                <p className="text-xs text-blue-200">Email</p>
                <p className="text-sm font-semibold">info@drbrcclinic.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">📍</span>
              <div>
                <p className="text-xs text-blue-200">Address</p>
                <p className="text-sm font-semibold">Rewari, Haryana, India</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-white/15 p-3 rounded-lg">🕒</span>
              <div>
                <p className="text-xs text-blue-200">Working Hours</p>
                <p className="text-sm font-semibold">Contact for timings</p>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-5 border-t border-blue-400">
            <p className="text-sm font-semibold">
              DR BRC Clinic
            </p>
            <p className="text-xs text-blue-200 mt-1">
              Your Health Is Our First Priority ❤️
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="md:col-span-3 p-6 md:p-8">

          <h2 className="text-xl font-bold text-blue-950">
            Send Us a Message
          </h2>

          <p className="text-gray-400 text-xs mt-1 mb-5">
            Fill in your details and send us your enquiry.
          </p>

          <form className="space-y-4">

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Your phone"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  Subject *
                </label>
                <select
                  defaultValue=""
                  required
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500"
                >
                  <option value="" disabled>Select subject</option>
                  <option>Appointment</option>
                  <option>General Enquiry</option>
                  <option>Services</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
              </div>

            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                Your Message *
              </label>
              <textarea
                rows={3}
                required
                placeholder="Write your message..."
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-3 text-sm outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-bold transition shadow-md"
            >
              Send Message →
            </button>

          </form>

        </div>

      </div>

      <p className="text-center text-xs text-gray-400 mt-5">
        © DR BRC Clinic | All Rights Reserved
      </p>

    </main>
  );
}
