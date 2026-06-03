import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../Card.jsx'
import { useFetch } from '../hook/useFetch.jsx'



export  function MovieList(props) {
 
const {flim:movies}= useFetch(props.apipath)

const nav=useNavigate()
  useEffect(()=>{
    document.title=props.title
     })
  return (
    <div>
      <main className="container">
        {props.title=="enjoy movies"?(
          <div className='border bg-body-teritary p-2'>
            <h4 className='text-success'>welcome to movies watch</h4>
            <p>dicover new movies and enjoy with your friends and relatives......</p>
            <button className='btn btn-info' onClick={()=>nav('/movies/upcoming')}>Explore More</button>
          </div>
        ):(" ")}
        <h4 className="text-danger mt-2 border-bottom">{props.title}</h4>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 ">
          {movies.map((movie)=>{
           return <Card key={movie.id} movie={movie}/>
          })}
      
      </div>
      </main>
      
      
    </div>
  )
}

