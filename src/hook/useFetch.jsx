import { useEffect, useState } from "react"


export const useFetch = (apipath,queryTerms="") => {
    
    
    const[flim,setf]=useState([]);
    const key=import.meta.env.VITE_API_KEY;
    const url=`https://api.themoviedb.org/3/${apipath}?api_key=${key}&query=${queryTerms}`;
   
    
    useEffect(()=>{
   async  function  getMovie(){
        fetch(url)
        .then((data)=>data.json())
        .then((jsondata)=>setf(jsondata.results))
        .catch(e=>console.log(e)
        )
    }  
    getMovie();
    },[url])
   console.log(flim);
   
    
  return {flim}
}



