import React from 'react'
import  { Route ,Routes} from 'react-router-dom'
import { MoviedDetails, MovieList, PagenotFound, Search } from '../pages'

export function Allroutes() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<MovieList title="enjoy movies"apipath="movie/now_playing"/>}></Route>
            <Route path='/movies/popular' element={<MovieList title="popular movies" apipath="movie/popular"/>}></Route>
            <Route path='/movies/upcoming' element={<MovieList title="upcoming movies" apipath="movie/upcoming"/>}></Route>
            <Route path='/movies/toprated' element={<MovieList title="Toprated movies" apipath="movie/top_rated"/>}></Route>
            <Route path='/movies/:id' element={<MoviedDetails/>}></Route>
            <Route path='search' element={<Search apipath='search/movie'/>}></Route>
            <Route path="*" element={<PagenotFound title="page not found"/>}></Route>
        </Routes>
    </div>
  )
}

