import { useState } from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

function Footer() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-[#010066] lg:!p-20 md:!p-15 !p-10">
      <div className="!pb-10 flex ">
        <div className="w-[100%]">
          <div>
            <h3 className="text-[#B8BFC6] uppercase text-[18px] font-black !pb-3">
              Nellai motors spares
            </h3>
          </div>
          <div className="">
            <p className="text-[16px] text-[#6e6e6e]">
              Established in{" "}
              <span className="text-[#B8BFC6] font-black">
                2001, Nellai Motors Spare (NMS){" "}
              </span>
              has been a trusted destination for bikers who value quality and
              reliability. We specialize in genuine spare parts sales for all
              major bike models, ensuring performance, durability, and safety on
              every ride. Alongside spares, our expert mechanics provide
              professional bike servicing — from routine maintenance to complex
              repairs. With decades of experience, we have built a strong
              reputation among riders in Ambasamudram and Tirunelveli. At NMS,
              our mission is simple: to keep every bike road-ready with
              authentic products and skilled service at fair prices. Your
              journey matters to us — and we make sure your bike is always ready
              for it.
            </p>
          </div>
        </div>
      </div>
      {/* quick links */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1">
        <div className="">
          <div className="">
            <div>
              <h3 className="text-[#B8BFC6] font-semibold text-[18px] uppercase">
                Quick Links
              </h3>
            </div>
            <div className="!py-2">
              <a href="/">
                <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 hover:text-white">
                  home
                </h2>
              </a>
              <a href="/servicepage">
                <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 hover:text-white">
                  Services
                </h2>
              </a>
              {/* <a href="/gallery">
                <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 hover:text-white">
                  Gallery
                </h2>
              </a> */}
              <a href="/aboutus">
                <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 hover:text-white">
                  About Us
                </h2>
              </a>
              <a href="/contactus">
                <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                  Contact Us
                </h2>
              </a>
            </div>
          </div>
        </div>
        <div className="">
          <div>
            <div>
              <h3 className="text-[#B8BFC6] font-semibold text-[18px] uppercase">
                Spare center
              </h3>
            </div>
            <div className="!py-2">
              <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                Ph : 09965558139
              </h2>
              <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                Agasthiyar Kovil, SH 39 no 97
                <br /> santhai bazaar opposite to,
                <br /> Ambasamudram, <br />
                Tamil Nadu - 627401
              </h2>
            </div>
          </div>
        </div>
        <div className=" ">
          <div>
            <div>
              <h3 className="text-[#B8BFC6] font-semibold text-[18px] uppercase">
                service center{" "}
              </h3>
            </div>
            <div className="!py-2">
              <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                Ph : 09965558139
              </h2>
              <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                Agasthiyar Kovil, SH 39 no 97
                <br /> santhai bazaar opposite to,
                <br /> Ambasamudram, <br />
                Tamil Nadu - 627401
              </h2>
            </div>
          </div>
        </div>
        <div className=" ">
          <div>
            <div className="">
              <h3 className="text-[#B8BFC6] font-semibold text-[18px] uppercase">
                spare center
              </h3>
            </div>
            <div className="!py-2">
              <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                Ph : 09965558139
              </h2>
              <h2 className="text-[16px] capitalize text-[#6e6e6e] !pb-2 ">
                Agasthiyar Kovil, SH 39 no 97
                <br /> santhai bazaar opposite to,
                <br /> Ambasamudram, <br />
                Tamil Nadu - 627401
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div>
        {/* saprator */}
        <div className="h-[1px] w-[100%] bg-[#6e6e6e] !my-5"></div>

        <div className="flex flex-col lg:flex-row justify-between items-center">
          <div className="flex gap-4 items-center ">
            <FaFacebookF
              className="text-[#6e6e6e]  hover:text-white"
              size={25}
            />
            <FaInstagram
              className="text-[#6e6e6e]  hover:text-white"
              size={25}
            />
            <FaYoutube className="text-[#6e6e6e]  hover:text-white" size={25} />
            <IoMdMail className="text-[#6e6e6e]  hover:text-white" size={25} />
          </div>
          <div>
            <div className="flex flex-row items-center !mt-5 !gap-5">
              <a
                href="/privacy"
                className="text-[#6e6e6e] hover:text-white hover:underline cursor-pointer"
              >
                Privacy Policy
              </a>
              <p className="text-[#6e6e6e]">|</p>
              <a
                href="/terms"
                className="text-[#6e6e6e] hover:text-white hover:underline cursor-pointer"
              >
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
        <div className="bg-transparent h-auto lg:h-[50px] flex flex-col lg:flex-row justify-center items-center text-[#6E6E6E] !text-[14px] sm:!text-[16px] !px-6 !py-4">
          <h4 className="text-[#6e6e6e] ">
            © 2025{" "}
            <a href="/" className="text-[#B8BFC6] hover:text-white">
              NMS.
            </a>{" "}
            All Rights Reserved.
          </h4>
        </div>
      </div>
    </div>
  );
}

export default Footer;
