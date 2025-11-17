import React from 'react'
import topAnime from '../data/animedata'
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Anime() {
  const [anime, setAnime] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setAnime(topAnime);
  }, []);
  
  return (
    <div className='container'>
      <button className='btn' onClick={() => navigate(-1)}>
      Go back
      </button>
      <div className="title">
        <h2>pop Anime</h2>
      </div>
      <div className="anime-container">
        {
          anime.map((item) => (
            <div className="anime-card" key={item.slug}>
              <img src={item.img} alt="anime-image" />
              <div className="anime-info">
                <div className="content-text">
                  <h3 className="anime-name">
                    {item.name}
                  </h3>
                  <span className='info'>{item.shortinfo}</span>
                </div>
                <Link to={`/anime/${item.slug}`}>
                    <div className="btn">Read</div>
                </Link>
              </div>
            </div> 
          ))
        }
      </div>
    </div>
  )
}

export default Anime