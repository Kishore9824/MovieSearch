import React from 'react'
import {Link, NavLink, useNavigate} from 'react-router-dom'

function Header() {
    const nav=useNavigate()
    const handleSearch=(e)=>{
        e.preventDefault();
        const queryTerms=e.target.search.value;
        e.target.reset();
        return nav(`/search?q=${queryTerms}`)
        
    }
  return (
    <div>
        <nav className='navbar navbar-expand-md bg-info navbar-light fixed-top'>
          
            <div className="container-fluid">
                
                <a href="#" className="navbar-brand"><i className="bi bi-camera-reels-fill me-2"></i> Astro Movies</a>
                  <button className='navbar-toggler' type="button" data-bs-toggle='collapse' data-bs-target='#top'>
                <span className='navbar-toggler-icon'></span>
            </button>
                <div className='collpase navbar-collapse  'id="top">
                    <ul className='navbar-nav ms-auto'>
                        <li className='nav-item'>
                            <NavLink to="/" className="nav-link"> Home</NavLink>
                            
                        </li>
                        <li className='nav-item'>
                            <NavLink to="/movies/toprated" className="nav-link">Top rated</NavLink>
                            
                        </li>
                        <li className='nav-item'>
                            <NavLink to="/movies/popular" className="nav-link"> Popular</NavLink>
                            
                        </li>
                        <li className='nav-item'>
                           <NavLink to="/movies/upcoming" className="nav-link">upcoming</NavLink>
                            
                        </li>
  

                    </ul>
                    <form onSubmit={handleSearch}>
                    <input type="search" name='search' className='form-control' placeholder='search here' />
                </form>
                </div>
                
            </div>

        </nav>
    </div>
  )
}

export default Header