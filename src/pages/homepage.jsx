import { useState } from 'react'
import Faq from '../components/faq'
import { FaAward } from "react-icons/fa";
import { AiFillThunderbolt } from "react-icons/ai";
import { RiMotorbikeFill } from "react-icons/ri";


function Homepage() {
  const [count, setCount] = useState(0)

  return (
    <div>

    <div className='bg-red-900 flex w-screen h-screen'>
        <h2>homepage</h2>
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
    <Faq/>
    </div>
  )
}

export default Homepage
