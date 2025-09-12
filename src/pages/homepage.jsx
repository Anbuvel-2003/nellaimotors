import { useState } from 'react'
import Faq from '../components/faq'
import { FaAward } from "react-icons/fa";
import { AiFillThunderbolt } from "react-icons/ai";
import { RiMotorbikeFill } from "react-icons/ri";
import bike1 from '../assets/bike.jpg';

function Homepage() {
  const [count, setCount] = useState(0)

  return (
    <div>

    <div className='bg-red-900 flex w-screen h-screen'>
        <h2>homepage</h2>
    </div>
    <div className='lg:!m-20 md:!m-15 !m-10  rounded-[10px] bg-[#EBEAFF]'>
      <div className='grid md:grid-cols-3 grid-cols-1 gap-10 place-items-center'>
        <div className=' md:w-[200px] md:h-[200px] lg:w-[200px] lg:h-[200px] !w-[100px] !h-[100px] flex flex-col justify-center items-center'>
          <h2 className='md:text-[50px] lg:text-[50px] !text-[30px] text-[#010066] font-mono'>25+</h2>
          <h5 className='text-[20px]  '>year's</h5>
        </div>
        <div className='md:w-[200px] md:h-[200px] lg:w-[200px] lg:h-[200px] !w-[100px] !h-[100px] flex flex-col justify-center items-center'>
          <h2 className='md:text-[50px] lg:text-[50px] !text-[30px] text-[#010066] font-mono'>3+</h2>
          <h5 className='text-[20px]'>Branch</h5>
        </div>
        <div className='md:w-[200px] md:h-[200px] lg:w-[200px] lg:h-[200px] !w-[100px] !h-[100px] flex flex-col justify-center items-center'>
          <h2 className='md:text-[50px] lg:text-[50px] !text-[30px] text-[#010066] font-mono'>1lak</h2>
          <h5 className='text-[20px]'>Customers</h5>
        </div>
      </div>
    </div>
    {/* Our mission */}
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

          {/*  shop */}
    <div className='!mt-[5%] w-full h-[500px] relative'>
      <img src={bike1} className='w-[100%] h-[100%] object-cover opacity-60 bg-[#EBEAFF]' />
      <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] !bg-[#EBEAFF] lg:!p-20 md:!p-15 !p-7 rounded-[20px] opacity-60 '>
        <h3 className='md:text-[25px] text-[18px] font-bold lg:text-[30px] text-[#010066]'>Ready to Upgrade Your Bike or Book a Service?</h3>
        <div className='lg:!mt-5 md:!mt-3 !mt-2  '>
          <h3 className='text-center !p-3 border border-[#010066] cursor-pointer hover:bg-[#010066] hover:text-white rounded-[10px] md:text-[20px] text-[15px] text-[#010066]'>Book Service</h3>
        </div>
        <h4></h4>
      </div>
    </div>
    <Faq/>
    </div>
  )
}

export default Homepage
