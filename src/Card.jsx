import React from 'react'
import pic from './assets/empty.jpg'
import { Link } from 'react-router-dom'

function Card(props) {
    const img=props.movie.poster_path?`https://image.tmdb.org/t/p/original${props.movie.poster_path}`:pic
  return (
    <div className='mb-3'>
        <div className="card" title={props.movie.title}>
            <img src={img} alt="" className="card-img-top" />
            <div className="card-body">
                <h5 className="card-title text-overflow-1">{props.movie.title}</h5>
                <p className="card-text text-overflow-2">{props.movie.overview}</p>
            </div>
            <div className='d-flex justify-content-between p-2 '>
                <Link to={`/movies/${props.movie.id}`} className=' btn btn-outline-success ms-2 stretched-link '>Read more</Link>
                <small><i className="bi bi-star text-warning "></i>{props.movie.vote_average}|{props.movie.vote_count} reviews</small>
            </div>


        </div>
    </div>
  )
}

export default Card