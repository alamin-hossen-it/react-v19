import React from 'react'
import { useParams } from 'react-router-dom'


const TodoDetails = () => {
  const params = useParams({})
  console.log(params)
  return (
    <div>
      <h1>Todo details...</h1>
      <h1>Your search value:{params.id}</h1>
    </div>
  )
}

export default TodoDetails
