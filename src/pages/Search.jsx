import React, { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFetch } from '../hook/useFetch';
import Card from '../Card.jsx'

export function Search(props) {
  const[searchParams]=useSearchParams();
  const queryTerms=searchParams.get('q');
  const{flim:movie}=useFetch(props.apipath,queryTerms);
  
  
  useEffect(()=>{
    document.title=`Search result for ${queryTerms}`
  })

  return (
    <main className="container">
     <h5>{movie.length==0?`no result found for${queryTerms}`:`Result found for ${queryTerms}`}

     </h5>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 ">
          {movie.map((movie)=>{
           return <Card key={movie.id} movie={movie}/>
          })}
      
      </div>
    </main>
  )
}

