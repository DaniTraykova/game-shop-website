import React, { useState, useEffect } from 'react'
import './mylibrary.css'
import GameRating from '../components/GameRating'

function MyLibrary({ games, reference }) {
  const [text, setText] = useState('');
  const [trailerGame, setTrailerGame] = useState(null); 

  // Затваряне на трейлъра с Escape
  useEffect(() => {
    if (!trailerGame) return;
    const handleKey = e => {
      if (e.key === 'Escape') setTrailerGame(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [trailerGame]);

  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(text.toLowerCase())
  );

  const formatDate = value => new Date(value).toLocaleDateString('en-GB');

  return (
    <section id="mylibrary" className="mylibrary" ref={reference}>
      <div className="container-fluid">
        <div className="row mb-3">
          <h1>
            My Library
            <span className="libraryCount">
              {games.length} {games.length === 1 ? 'game' : 'games'}
            </span>
          </h1>
        </div>

        {games.length === 0 ? (
          <div className="libraryEmpty">
            <i className="bi bi-collection-play"></i>
            <h2>You have not bought any games yet</h2>
            <p>Games you buy will appear here.</p>
          </div>
        ) : (
          <>
            <div className="row">
              <div className="col-12 d-flex align-items-center justify-content-end">
              <div className="search">
                <i className="bi bi-search"></i>
                <input
                  type="text"
                  name="search"
                  value={text}
                  placeholder="Search purchased games..."
                  onChange={e => setText(e.target.value)}
                />
                </div>
              </div>
            </div>

            <div className="row">
              {filteredGames.length === 0 ? (
                <h2>No games match your search</h2>
              ) : (
                filteredGames.map(game => (
                  <div key={game.id} className="col-xl-3 col-lg-4 col-md-6">
                    <div className="libraryCard">
                      <img src={game.img} alt={game.title} />
                      <span className="owned">
                        <i className="bi bi-check-circle-fill"></i> Owned
                      </span>

                      <div className="libraryMeta">
                        <span className="libraryTag">{game.level}</span>
                        <GameRating rating={game.rating} />
                      </div>

                      <div className="libraryTitle">{game.title}</div>
                      <div className="libraryCategory">{game.category}</div>

                      <div className="libraryInfo">
                        <span>
                          <i className="bi bi-calendar-check"></i> {formatDate(game.purchased_at)}
                        </span>
                        <span>${Number(game.price_paid).toFixed(2)}</span>
                      </div>

                      <button
                        type="button"
                        className="trailerBtn"
                        disabled={!game.trailer}
                        onClick={() => setTrailerGame(game)}
                      >
                        <i className="bi bi-play-circle-fill"></i> Watch trailer
                      </button>

                      {(game.download_windows || game.download_mac || game.game_link) && (
                        <div className="downloadRow">
                          {game.download_windows && (
                            <a
                              className="downloadBtn"
                              href={game.download_windows}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                            >
                              <i className="bi bi-windows"></i> Windows
                            </a>
                          )}
                          {game.game_link && (
                            <a
                              className="downloadBtn"
                              href={game.game_link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <i className="bi bi-link-45deg"></i> Play on Itch.io
                            </a>
                          )}
                          {game.download_mac && (
                            <a
                              className="downloadBtn"
                              href={game.download_mac}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                            >
                              <i className="bi bi-apple"></i> Mac
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {trailerGame && (
        <div className="trailerOverlay" onClick={() => setTrailerGame(null)}>
          <div className="trailerBox" onClick={e => e.stopPropagation()}>
            <button type="button" className="trailerClose" onClick={() => setTrailerGame(null)}>
              <i className="bi bi-x-lg"></i>
            </button>
            <video
            src={trailerGame.trailer}
            controls
            autoPlay
            playsInline
          ></video>
          </div>
        </div>
      )}
    </section>
  );
}

export default MyLibrary;
