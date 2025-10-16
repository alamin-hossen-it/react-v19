import React, { useState } from 'react'

const LightDarkMode = () => {
    const [mode, setMode] = useState(false)
  
   
  return (
    <div className='flex flex-col items-center justify-center'>
      <h1 className='font-bold text-2xl'>{mode?"Dark":"Light"}</h1>
      <button onClick={()=> setMode(!mode)} className='bg-blue-600 font-bold text-white px-5 py-1 border rounded-md cursor-pointer mt-2'>Click</button>
    </div>
  )
}

export default LightDarkMode
