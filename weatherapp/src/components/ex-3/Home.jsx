import React from 'react'
import {Link} from "react-router-dom"

const Home = () => {
  return (
    <div className=' bg-blue-500 border rounded-md'>
        <h1 className='text-3xl flex items-center justify-center'>Welcome to home page...</h1>
        <nav className=' flex items-center justify-between text-2xl text-white font-bold py-2 px-3 mb-4 '>
           <Link className='bg-gray-700 text-white py-1 px-2 border rounded-md' to={'/about'}>About</Link>
           <Link className='bg-gray-700 text-white py-1 px-2 border rounded-md' to={'/todo'}>Todo</Link>
         </nav>
    </div>
  )
}

export default Home
