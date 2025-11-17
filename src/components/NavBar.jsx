import React from 'react'
import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <>
    <nav>
        <div className="nav-items container">
            <div className="logo">
                <h1>My Anime Wiki</h1>
                </div>
                <ul>
                    <li><Navlink to="/">Home</Navlink></li>
                    <li><NavLink to="/anime">Anime</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                </ul>
        </div>
    </nav>
    </>
  )
}

export default NavBar