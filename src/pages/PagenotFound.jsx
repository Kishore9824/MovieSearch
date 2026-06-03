import React from 'react'
import notf from '../assets/pg.png'
import { useNavigate } from 'react-router-dom'

export function PagenotFound() {
  const navigator=useNavigate()
  return (
    <div>
      <img src={notf}alt="" />
      <button className='btn btn-danger' onClick={()=>{navigator('/')}}>go to home</button>
    </div>
  )
}

