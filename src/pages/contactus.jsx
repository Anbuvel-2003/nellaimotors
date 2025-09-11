import { useState } from 'react'
import Aboutus from '../assets/aboutus.jpg'
import Faq from '../components/faq'


function Contactus() {
  const [count, setCount] = useState(0)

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
      <div className=''>

      <Faq/>
      </div>
        </div>
  )
}

export default Contactus
