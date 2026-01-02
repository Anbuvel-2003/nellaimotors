import React from 'react';
import service from '../assets/homepage.png';

const Homepagesection = () => {
  return (
    <section className="relative bg-white h-[100%]">
      {/* Background Image (Desktop only) */}
      <div className="absolute inset-0  lg:block ">
        <img
          className="object-cover !w-full h-[100%] rounded-md shadow"
          src={service}
          alt="Service"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative !px-4 !py-12 mx-auto sm:!py-16 lg:!py-24 xl:!pt-32 xl:!pb-44  sm:!px-6 lg:!px-8 flex justify-center items-center  h-[100%] ">
        <div className="max-w-2xl mx-auto text-center lg:max-w-xl lg:text-left lg:mx-0">
          <h1 className="text-3xl font-bold text-white sm:text-4xl xl:text-5xl xl:leading-tight lg:text-center">
            Expert Bike Service You Can Trust
          </h1>
          <p className="!mt-6 text-base font-normal leading-7 text-gray-300  xl:!pr-0 lg:!pr-12 lg:text-center">
            Since 2001, NMS has been providing riders with professional bike
            servicing, genuine spares, and care that keeps every ride safe and smooth.
          </p>

          <div className="flex items-center justify-center !mt-8 space-x-4 lg:justify-center xl:!mt-12">
            <a
              href="/Appointment"
              className="inline-flex items-center justify-center !px-5 !py-3 text-base font-semibold text-gray-900 transition-all duration-200 bg-white rounded-md shadow hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white"
            >
              Book Your Service Now
            </a>
          </div>
        </div>
      </div>

      {/* Background Image (Mobile only) */}
      {/* <div className="mt-8 lg:hidden">
        <img
          className="object-cover w-full rounded-md shadow"
          src={service}
          alt="Service"
        />
      </div> */}
    </section>
  );
};

export default Homepagesection;
