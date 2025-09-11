import { useState } from "react";
import Aboutus from "../assets/aboutus.jpg";
import { FaAward } from "react-icons/fa";
import { AiFillThunderbolt } from "react-icons/ai";
import { RiMotorbikeFill } from "react-icons/ri";

function AboutUs() {
  const [count, setCount] = useState(0);

  const teamMembers = [
  {
    name: "anbuvel",
    role: "developer",
    img: Aboutus,
  },
  {
    name: "hariram",
    role: "owner",
    img: Aboutus,
  },
  {
    name: "anbuvel",
    role: "developer",
    img: Aboutus,
  },
  {
    name: "hariram",
    role: "owner",
    img: Aboutus,
  },
  {
    name: "anbuvel",
    role: "developer",
    img: Aboutus,
  },
  {
    name: "hariram",
    role: "owner",
    img: Aboutus,
  },
  {
    name: "anbuvel",
    role: "developer",
    img: Aboutus,
  },
  {
    name: "hariram",
    role: "owner",
    img: Aboutus,
  },
  {
    name: "anbuvel",
    role: "developer",
    img: Aboutus,
  },
  {
    name: "hariram",
    role: "owner",
    img: Aboutus,
  },

];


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
            About us{" "}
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
      {/* our mission */}
      <div>
        <div className="!mt-[3%]">
          <h3 className="md:text-[40px] text-[20px] font-bold lg:text-[40px] text-[#010066] text-center md:!pb-5 sm:!pb-2">
            Our Mission
          </h3>
          <h6 className="md:text-[18px] text-[16px] text-center text-[#6e6e6e] !pb-10 !px-10">
            At NMS, our mission is to provide riders with genuine spare parts
            and expert
            <span className="hidden md:inline">
              <br />
            </span>
            bike servicing that ensures safety, performance, and peace of mind.
            Since 2001,
            <span className="hidden md:inline">
              <br />
            </span>
            we’ve been building trust, one bike at a time.
          </h6>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:!mx-20 md:!mx-15 !mx-10 ">
            <div className="bg-[#EBEAFF] !p-10 rounded-[10px] !mb-10">
              <div className="place-items-center">
                <FaAward
                  className="text-[#010066]  !pb-5 text-[100px]"
                  size={80}
                />
                <h3 className="text-center text-[20px] font-bold text-[#010066]">
                  Expert Service
                </h3>
                <h6 className="text-center text-[18px] font-bold text-[#6e6e6e] !py-2">
                  Skilled Hands, Trusted Care
                </h6>
                <p className="text-center text-[16px] text-[#6e6e6e]">
                  At NMS, our certified mechanics bring years of experience to
                  every repair and service. We focus on precision, reliability,
                  and genuine care to ensure your bike runs at its best.
                </p>
              </div>
            </div>
            <div className="bg-[#EBEAFF] !p-10 rounded-[10px] !mb-10">
              <div className="place-items-center">
                <AiFillThunderbolt
                  className="text-[#010066]  !pb-5 text-[100px]"
                  size={80}
                />
                <h3 className="text-center text-[20px] font-bold text-[#010066]">
                  Fast Turnaround
                </h3>
                <h6 className="text-center text-[18px] font-bold text-[#6e6e6e] !py-2">
                  Quick, Without Compromise
                </h6>
                <p className="text-center text-[16px] text-[#6e6e6e]">
                  We understand the importance of time for every rider. That’s
                  why we deliver fast, efficient service without compromising on
                  quality — so you’re back on the road sooner.
                </p>
              </div>
            </div>
            <div className="bg-[#EBEAFF] !p-10 rounded-[10px] !mb-10">
              <div className="place-items-center">
                <RiMotorbikeFill
                  className="text-[#010066]  !pb-5 text-[100px]"
                  size={80}
                />
                <h3 className="text-center text-[20px] font-bold text-[#010066]">
                  Genuine Spares
                </h3>
                <h6 className="text-center text-[18px] font-bold text-[#6e6e6e] !py-2">
                  Performance You Can Rely On
                </h6>
                <p className="text-center text-[16px] text-[#6e6e6e]">
                  We supply only authentic, high-quality spare parts designed to
                  match your bike’s performance needs. With NMS, you get
                  durability, safety, and true value in every product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our story */}
      <div className="lg:!mt-20 lg:!m-20 md:!m-15 !m-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col items-center justify-center">
            <h4 className="md:text-[40px] text-[20px] font-bold lg:text-[40px] text-[#010066] text-center md:!pb-5 !pb-2">
              Our Story
            </h4>
            <p className="md:text-[18px] text-[16px] text-left text-[#6e6e6e] !pb-10 ">
              Founded in 2001, NMS began as a small garage in Ambasamudram with
              a passion for bikes and a commitment to quality care. What started
              with a few loyal customers has grown into a trusted hub for riders
              across the region. Our vision has always been clear — to make
              genuine spare parts and expert servicing accessible to every bike
              owner. With two branches now operating in Ambasamudram and
              Tirunelveli, we proudly serve thousands of happy customers. Our
              skilled mechanics ensure that every bike, whether it’s routine
              maintenance or major repairs, gets the attention it truly
              deserves. Over the years, we’ve built a reputation for
              reliability, trust, and rider-first service. At NMS, we believe
              every bike tells a story, and we are proud to be your partner in
              every ride.
            </p>
          </div>
          <img src={Aboutus} alt="" className="w-[100%]" />
        </div>
      </div>
      {/* meet our expert */}
      <div>
        <div className="!mt-[3%]">
          <h3 className="md:text-[40px] text-[20px] font-bold lg:text-[40px] text-[#010066] text-center md:!pb-5 sm:!pb-2">
            Meet Our Experts
          </h3>
          <h6 className="md:text-[18px] text-[16px] text-center text-[#6e6e6e] !pb-10 !px-10">
            Our team of trained mechanics and service professionals bring
            decades of hands-on experience
            <span className="hidden md:inline">
              <br />
            </span>
            . Each expert is passionate about bikes and dedicated to delivering
            reliable servicing,
            <span className="hidden md:inline">
              <br />
            </span>{" "}
            whether it’s a simple oil change or a complex engine repair.
            <span className="hidden md:inline">
              <br />
            </span>
            we’ve been building trust, one bike at a time.
          </h6>
          <div className="grid lg:grid-cols-3 grid-cols-1 !gap-10 lg:w-[88vw] w-full !mt-10 justify-between lg:!m-20 md:!m-15 !m-10">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="cursor-pointer md:w-[100%] w-[80%]  group"
                style={{
                  boxShadow: "0px 0px 30px rgba(28, 28, 28, 0.07)",
                }}
              >
                <div className="relative w-full h-[80%] overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full  transform transition-all duration-500 group-hover:scale-110 bg-amber-200 object-cover"
                  />
                </div>
                <div className="!px-5 !pt-1">
                  <h3 className="text-[#010066] lg:text-[20px] md:text-[18px] sm:text-[16px] text-[14px] font-medium text-center">
                    {member.name}
                  </h3>
                  <h3 className="text-[#888888] lg:text-[16px] md:text-[16px] text-[14px] font-normal text-center">
                    {member.role} 
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
