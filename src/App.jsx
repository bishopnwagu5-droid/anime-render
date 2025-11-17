import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import NavBar from './components/NavBar'
import Anime from './pages/Anime'
import About from './pages/About'
import "./styles.css";

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
       <Route path='/' elements={<Home/>}/>
       <Route path='/anime' elements={<Anime/>}/>
       <Route path='/about' elements={<About/>}/>
       <Route path="/anime/:slug" element={<AnimeDetails/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App