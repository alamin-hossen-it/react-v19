import React from 'react'

const Skeleton = () => {
  return (
    <div>
       <div className="bg-gray-300 animate-pulse rounded-md p-2 my-2">
      <div className="h-2 w-2/3 bg-gray-400 rounded mb-2"></div>
      <div className="h-1 w-1/2 bg-gray-400 rounded"></div>
    </div>
    </div>
  )
}

export default Skeleton
