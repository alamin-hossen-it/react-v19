import React from 'react'
import { Compo2 } from './Compo2'

const Compo = ({title, name, age}) => {
  return (
  
<div>
       <div className='flex flex-col items-center justify-center bg-gray-700 mx-3 mt-10 shadow-lg border rounded-md'>
       <h1>I'm from compo1</h1>
      <h1 className='font-bold py-3 text-white text-2xl'>Hello i am Component1</h1>
      <h1 className='font-bold py-3 text-black text-2xl'>Status: {title}</h1>
      <h1 className='font-bold py-3 text-blue-700 text-2xl'>Name: {name}</h1>
      <h1 className='font-bold py-3 text-orange-700 text-2xl'>Age: {age}</h1>
      
    </div>
   <Compo2 title={title} name={name} age={age}/>
</div>
  )
}

export default Compo
