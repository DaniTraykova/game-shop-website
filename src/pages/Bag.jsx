import React, {useState, useEffect, useContext} from 'react'
import {AppContext} from '../App'
import './bag.css'
import ShopBagItem from '../components/ShopBagItem'

function Bag({games, reference}) {
  const {checkout} = useContext(AppContext);
  const [total, setTotal] = useState(0);
  const [paying, setPaying] = useState(false);

  const handleCheckout = async e => {
    e.preventDefault();
    if (paying) return; // защита от двойно кликване
    setPaying(true);
    await checkout();
    setPaying(false);
  };

  const handleTotalPayment = () => {
    return games
      .map(game => game.price * (1 - game.discount))
      .reduce((accumulator, currentValue) => accumulator + currentValue, 0)
      .toFixed(2);
  };

  useEffect(() => {
    setTotal(handleTotalPayment());
  }, [games]);

  return (
    <section id="bag" className="bag" ref={reference}>
        <div className="container-fluid">
            <div className="row mb-3">
              <h1>My Bag</h1>
            </div>
        </div>
        {
          games.length === 0? (
            <h2>Your bag is empty</h2>
          ): (
            <>
              <div className="row">
                <div className="table-responsive">
                  <table className="shopBagTable table table-borderless align-middle">
                    <thead>
                      <tr>
                        <th scope="col">No.</th>
                        <th scope="col">Preview</th>
                        <th scope="col">Game</th>
                        <th scope="col">Price</th>
                        <th scope="col">Discount</th>
                        <th scope="col">Payment</th>
                        <th scope="col">Remove</th>
                      </tr>
                    </thead>
                      <tbody>
                        {
                          games.map((game, index) => (
                            <ShopBagItem index={index} key={game.id} game={game}/>
                          ))
                        }
                      </tbody>
                  </table>
                </div>
              </div>
              <div className="row d-flex justify-content-between mt-5">
                <div className="col-lg-2 d-flex align-items-center">
                  <p className="itemCount">Total Item: {games.length}</p>
                </div>
                <div className="col-lg-10 d-flex justify-content-end">
                  <div className="payment">
                    Total: {total}
                    <a href="#" onClick={handleCheckout}>
                      {paying ? "Processing..." : "Check out"} <i className="bi bi-wallet2"></i>
                    </a>
                  </div>
                </div>
              </div>
            </>
          )
        }
    </section>
  )
}

export default Bag