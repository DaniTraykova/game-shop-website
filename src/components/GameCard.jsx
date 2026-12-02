import React, {useContext} from "react"
import "./gameCard.css"
import GameRating from "./GameRating"
import { AppContext } from "../App";

function GameCard({game}) {
    const {wishlist, library, bag, addToWishlist, removeFromWishlist, addToBag} = useContext(AppContext);

    // Сравняваме по id, а не по референция на обект
    const inWishlist = wishlist.some(item => item.id === game.id);
    const inBag = bag.some(item => item.id === game.id);
    const owned = library.some(item => item.id === game.id); // вече купена

    const handleLike = e => {
        e.preventDefault();
        inWishlist ? removeFromWishlist(game) : addToWishlist(game);
    };

    const handleAddToBag = e => {
        e.preventDefault();
        if (!inBag) addToBag(game);
    };

  return (
    <div className="col-xl-3 col-lg-4 col-md-6">
        <div className="gameCard">
            <img src={game.img} alt={game.title} className="img-fluid"/>
        <a
            href="#"
            className={ `like ${inWishlist ? "active" : "undefined"}` }
            onClick={handleLike}
        >
            <i className="bi bi-heart-fill"></i>
        </a>
        <div className="gameFeature">
            <span className="gameType">{game.level}</span>
            <GameRating rating={game.rating} />
        </div>
        <div className="gameTitle mt-4 mb-3">{game.title}</div>
        <div className="gamePrice">
            {game.discount !== 0 && (
                <>
                    <span className="discount">
                        <i>{Math.round(game.discount * 100)}%</i>
                    </span>
                    <span className="prevPrice">${game.price.toFixed(2)}</span>
                </>
            )}
            <span className="currentPrice">
                ${((1-game.discount) * game.price).toFixed(2)}
            </span>
        </div>
        {/* Купена игра не може да се добави пак в количката */}
        {!owned && (
            <a href="#" className="addBag" onClick={handleAddToBag}>
                <i className="bi bi-bag-plus-fill"></i>
            </a>
        )}
        </div>
    </div>
  );
}

export default GameCard
