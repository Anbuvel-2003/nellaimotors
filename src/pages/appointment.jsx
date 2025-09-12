import { useState } from "react";

function Appointment() {
  const [count, setCount] = useState(0);

  return (
    <div className="lg:!mt-[6%] md:!mt-[5%] !mt-[20%]">
      <div className="min-h-screen lg:!w-[90%] md:!w-[90%] !w-[80%] !my-10 bg-gray-100 flex items-center justify-center p-4 lg:!mx-20 md:!mx-15 !mx-10">
        <div className=" w-[100%] bg-white shadow-lg rounded-2xl lg:!p-8 md:!p-6 !p-4">
          <h2 className="text-2xl font-bold text-gray-800 !mb-6 text-center">
            Bike Service Booking Form
          </h2>

          <form action="#" method="POST" className="space-y-5">
            {/* Full Name */}
            <div className="!py-2">
              <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Phone Number */}
            <div className="!py-2">
              <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div className="!py-2">
              <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                Email (optional)
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Bike Brand & Model */}
            <div className="!py-2">
              <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                Bike Brand & Model *
              </label>
              <input
                type="text"
                placeholder="e.g., Yamaha R15, Royal Enfield Classic 350"
                className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Service Type */}
            <div className="!py-2">
              <label className="block text-[18px] font-medium text-[#010066] mb-1">
                Service Type *
              </label>
              <select className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                <option>Select service</option>
                <option>General Service</option>
                <option>Oil Change</option>
                <option>Full Check-up</option>
                <option>Repairs</option>
              </select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 !py-3 ">
              <div>
                <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                  Preferred Time *
                </label>
                <input
                  type="time"
                  className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Pickup & Drop */}
            <div className="!py-3">
              <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                Pickup & Drop *
              </label>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pickup"
                    value="yes"
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Yes</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pickup"
                    value="no"
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="!py-3">
              <label className="block text-[18px] font-medium text-[#010066] !mb-1">
                Additional Notes / Issues
              </label>
              <textarea
                rows="3"
                placeholder="Describe any issues or special requests"
                className="w-full !px-4 !py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full border border-[#010066] hover:text-white text-[#010066] font-semibold !py-3 rounded-lg hover:bg-[#010066] transition"
              >
                Book Service
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Appointment;
