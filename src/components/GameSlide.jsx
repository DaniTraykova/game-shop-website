import React from 'react'
import {SwiperSlide} from 'swiper/react'

function GameSlide({game, active, toggleVideo}) {
  return (
    <div className="gameSlider">
        <img src={game.img} alt="Game Image" />
        {game.trailer && (
        <div className={`video ${active ? 'active' : undefined}`}>
            <video
            src={game.trailer}
            autoPlay
            muted
            loop
            playsInline
            controls
        ></video>
        </div>
        )}
        <div className="content">
            <h2>{game.title}</h2>
            <p>{game.description}</p>
            <div className="buttons">
                <a href="#" className="orderBtn">
                    Order Now
                </a>
                <a 
                    href="#"
                    className={`playBtn ${active ? 'active' : undefined}`}
                    onClick={toggleVideo}
                >
                    <span className="pause">
                        <i className="bi bi-pause-fill"></i>
                    </span>
                    <span className="play">
                        <i className="bi bi-play-fill"></i>
                    </span>
                </a>
            </div>
        </div>
    </div>
  )
}

export default GameSlide