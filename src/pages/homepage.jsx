import { useState } from 'react'


function Homepage() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-red-900 flex w-screen h-screen'>
        <h2>homepage</h2>
    </div>
  )
}

export default Homepage
