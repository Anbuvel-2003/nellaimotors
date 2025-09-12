import { useRef, useState } from "react";
import Aboutus from "../assets/aboutus.jpg";
import Faq from "../components/faq";
import bike1 from '../assets/bike.jpg';

function Contactus() {
  const formRef = useRef(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    // const serviceId = "service_izs7lb5";
    // const templateId = "template_rp7t40i";
    // const publicKey = "XXtXUnqUm8Q0As020";
    // const templateparams = {
    //   title: subject,
    //   name: name,
    //   message: message,
    //   email: email,
    // };
    // emailjs
    //   .send(serviceId, templateId, templateparams, publicKey)
    //   .then((response) => {
    //     console.log("email sent successfully", response);
    //   });
  };
  return (
    <div className="!mt-[4%]">
      <div className="w-full relative h-[800px]">
        <img
          src={Aboutus}
          alt="Aboutus"
          className="w-[100%] h-[100%] bg-[#ffffff] opacity-80"
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#EBEAFF] lg:!p-15 md:!p-15 !p-5  w-[85%] sm:w-[350px] md:w-[700px] lg:w-[900px]  rounded-[20px]  ">
          <h2 className="md:text-[40px] text-[20px] lg:text-[40px] text-[#010066] uppercase">
            Contact Us{" "}
          </h2>
          <p className="md:text-[18px] lg:text-[18px] text-[16px] text-[#6e6e6e]">
            Since{" "}
            <span className="text-[#010066] font-bold">
              2001, Nellai Motors Spare (NMS)
            </span>{" "}
            has been the trusted choice for riders, offering genuine bike spares
            and expert servicing under one roof.
            <span className="hidden md:block lg:block">
              With branches in Ambasamudram and Tirunelveli, we are committed to
              keeping every ride safe, smooth, and reliable.
            </span>
          </p>
        </div>
      </div>
      <div className=" lg:!mx-20 md:!mx-15 !mx-10">
        <div className="lg:!mt-30 md:!mt-20 !mt-10">
          <h2 className="md:text-[40px] text-[20px] font-bold lg:text-[40px] text-[#010066] text-center !pb-2">
            Get in Touch with Us
          </h2>
          <h2 className="md:text-[18px] text-[16px] text-center text-[#6e6e6e]">
            Have questions about your bike, spare parts, or service? Our team is
            here to help!
          </h2>
        </div>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-6 lg:!mt-15 md:!mt-10 !mt-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
            <div>
              <label
                htmlFor="name"
                className="block text-[#010066] font-syne lg:text-2xl sm:text-xl !mb-2"
              >
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                required
                className="w-full !px-4 !py-3 border border-gray-300 rounded-lg transition duration-200 !mb-3"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[#010066] font-syne lg:text-2xl sm:text-xl !mb-2"
              >
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="email"
                name="email"
                required
                className="w-full !px-4 !py-3 border border-gray-300 rounded-lg  transition duration-200 !mb-3"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-[#010066] font-syne lg:text-2xl sm:text-xl !mb-2"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              name="subject"
              className="w-full !px-4 !py-3 border border-gray-300 rounded-lg  transition duration-200 !mb-3"
              placeholder="How can we help?"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-[#010066] font-syne lg:text-2xl sm:text-xl !mb-2"
            >
              Your Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows="5"
              className="w-full !px-4 !py-3 border border-gray-300 rounded-lg transition duration-200 !mb-3"
              placeholder="Tell us about your project..."
            ></textarea>
          </div>

          <div>
            <button
              type="submit"
              className="lg:w-1/7 md:w-1/3 w-full cursor-pointer relative overflow-hidde border  !bg-white hover:text-white border-[#010066] hover:!bg-[#010066] text-[#010066] font-medium !py-3 !px-6 rounded-lg transition duration-200"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
      {/* our online shopping is comming soon  */}
      <div>

      </div>
      {/* book a service */}
       <div className='!mt-[5%] w-full h-[500px] relative'>
            <img src={bike1} className='w-[100%] h-[100%] object-cover opacity-60 bg-[#EBEAFF]' />
            <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] !bg-[#EBEAFF] lg:!p-20 md:!p-15 !p-7 rounded-[20px] opacity-60 '>
              <h3 className='md:text-[25px] text-[18px] font-bold lg:text-[30px] text-[#010066]'>Ready to Upgrade Your Bike or Book a Service?</h3>
              <a className='lg:!mt-5 md:!mt-3 !mt-2   ' href="/Appointment">
                <h3 className='text-center !p-3 border border-[#010066] cursor-pointer hover:bg-[#010066] hover:text-white rounded-[10px] md:text-[20px] text-[15px] text-[#010066] ' >Book Service</h3>
              </a>
              <h4></h4>
            </div>
          </div>
      {/* <div>

      </div> */}
      <div className="">
        <Faq />
      </div>
    </div>
  );
}

export default Contactus;
