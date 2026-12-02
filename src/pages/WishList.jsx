import React from 'react'
import './wishlist.css'
import GameCard from '../components/GameCard'

function WishList({games, reference}) {
  return (
    <section id="wishlist" className="wishlist" ref={reference}>
        <div className = "container-fluid">
            <div className="row mb-3">
                <h1>My Wishlist</h1>
            </div>
            <div className="row">
                {games.length === 0 ? (
                  <h2> Your wishlist is empty</h2>
                ) : (
                  games.map(game => <GameCard key={game.id} game={game} />)
                )}
            </div>
        </div>
    </section>
  );
}

export default WishList