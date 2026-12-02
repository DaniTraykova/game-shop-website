import React, {useState, useEffect} from 'react'
import './gameRating.css'

function GameRating({rating}) {
    const [stars, setStars] = useState([]);

    const generateState = () => {
        let stars = [];
        if(rating > 5 || rating < 1) {
            return;
        }
        for(let i = 0; i < rating; i++) {
            stars.push(1);
        }

        return stars;
    }

    useEffect(() => {
        setStars(generateState());
    }, []);

  return (
    <div className="gameRating">
        {stars.map((star, index) => (
            <i key={index} className="bi bi-star-fill"></i>
        ))}
    </div>
  )
}

export default GameRating 