import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import pic from '../assets/empty.jpg'

export function MoviedDetails() {
  const params=useParams()
  const key=import.meta.env.VITE_API_KEY;
  const url=`https://api.themoviedb.org/3/movie/${params.id}?api_key=${key}`
  const[movie,setmovie]=useState([])
  
  useEffect(()=>{
    async function fetchMovie() {
      fetch(url)
      .then((data)=>data.json())
      .then((jdata)=>setmovie(jdata))
      .catch(e=>console.log(e))
      
    }
    fetchMovie();
  })
  useEffect(()=>{
    document.title=movie.title
  })
  const img=movie.poster_path?`https://image.tmdb.org/t/p/original${movie.poster_path}`:pic;
  const handleTime=(min)=>{
    const hrs=Math.floor(min/60);
    const m=min%60;
    return `${hrs}hs ${m}m`;
  }
  return (
    <main className='container'>
      <h5 className='text-danger border-bottom mb-2 py-2'>{movie.title}</h5>
      <div className="row">
        <div className="col-md-4">
          <img src={img}alt="" className="img-fluid img-thumbnail " />
        </div>
        <div className="col-md-8 mt-3">
          <h5 className="text-primary">{movie.title}</h5>
          <p>{movie.overview}</p>
          {movie.genres?(
            <p className='d-flex gap-3'>
                {movie.genres.map((gen)=>(
                  <span className='badge bg-danger' key={gen.id}>{gen.name}</span>
                ))}
            </p>
           ):(" ")}
           <p className='m-2'>
            <i className='bi bi-star-fill text-warning'></i> {movie.vote_average} |
            <i className='bi bi-people-fill text-success ms-2'></i> {movie.vote_count} reviews

           </p>
           <table className='table table-bordered w-50'>
            <tbody>
              <tr>
                <th>RunTime</th>
                <td>{handleTime(movie.runtime)}</td>
              </tr>
              <tr>
                <th>Budget</th>
                <td>{movie.budget} $</td>
              </tr>
              <tr>
                <th>Revenue</th>
                <td>{movie.revenue} $</td>
              </tr>
              <tr>
                <th>Relaese_Date</th>
                <td>{movie.release_date}</td>
              </tr>
            </tbody>

           </table>

           <a href={`https://www.imdb.com/title/${movie.imdb_id}/`} target="_blank" className='btn btn-warning'> View in imdb</a>
        </div>
      </div>

    </main>
  )
}

