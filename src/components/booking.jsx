function BookingBenefits() {
  return (
    <section className="bg-gray-50 !py-16 !px-6 lg:!px-20">
      <div className="lg:w-full md:w-full !w-[90%]   mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#010066] !mb-6">
          Why Book Your Service With Us?
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl !mx-auto !mb-12">
          At NMS, we don’t just repair bikes — we ensure safety, performance, and peace of mind.
          Join thousands of riders who trust us since 2001.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 !gap-8">
          {/* Feature 1 */}
          <div className="bg-white !p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="w-14 h-14 flex items-center justify-center bg-[#010066]/10 text-[#010066] rounded-full !mx-auto !mb-4 text-2xl">
              🛠️
            </div>
            <h3 className="text-xl font-semibold text-gray-800 !mb-2">Expert Mechanics</h3>
            <p className="text-gray-600">
              Our certified mechanics use genuine parts and latest tools for every service.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white !p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="w-14 h-14 flex items-center justify-center bg-[#010066]/10 text-[#010066] rounded-full !mx-auto !mb-4 text-2xl">
              ⏱️
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Quick Turnaround</h3>
            <p className="text-gray-600">
              Save time with efficient servicing and easy booking slots.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white !p-6 rounded-xl shadow hover:shadow-lg transition">
            <div className="w-14 h-14 flex items-center justify-center bg-[#010066]/10 text-[#010066] rounded-full !mx-auto !mb-4 text-2xl">
              🚚
            </div>
            <h3 className="text-xl font-semibold text-gray-800 !mb-2">Pickup & Drop</h3>
            <p className="text-gray-600">
              Enjoy hassle-free pickup & drop options for your convenience.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="!mt-12">
          <a
            href="/Appointment"
            className="inline-block !px-8 !py-3 rounded-lg bg-[#010066] text-white font-semibold shadow hover:bg-[#00004d] transition"
          >
            Book Your Service Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default BookingBenefits;
