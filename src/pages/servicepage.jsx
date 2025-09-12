import { useState } from 'react'
import BookingBenefits from '../components/booking'


function Service() {
  const [count, setCount] = useState(0)

  return (
   <div className="lg:!mt-[6%] md:!mt-[5%] !mt-[20%]">
    <div className='lg:!m-20 md:!m-15 !m-10'>

   <BookingBenefits/>
    </div>
   </div>
  )
}

export default Service
