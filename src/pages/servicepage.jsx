import { useState } from 'react'
import BookingBenefits from '../components/booking'
import Herosection from '../components/hero'


function Service() {
  const [count, setCount] = useState(0)

  return (
    <div className='lg:!mt-[4%] md:!mt-[5%] !mt-[15%]'>
      <div className='!w-full !h-screen'>
        <Herosection/>
    </div>
    <div className='lg:!m-20 md:!m-15 !m-10'>

   <BookingBenefits/>
    </div>
    </div>
   
  )
}

export default Service
