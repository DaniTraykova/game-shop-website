import React, {useContext} from "react";
import "./header.css";
import userImg from "../images/user.jpg";
import { AppContext } from "../App";
import { useAuth } from "../context/AuthContext";

function Header({ toggleActive, goTo }) {
    const {wishlist, bag} = useContext(AppContext);
    const {user, signOut} = useAuth();

    const handleLogout = e => {
        e.preventDefault();
        signOut();
    };

    return(
        <header>
            <a href="#" className="menu" onClick={toggleActive}>
                <i className="bi bi-sliders"></i>
            </a>

            <div className="userItems">
                <a href="#" className="icon" onClick={e => { e.preventDefault(); goTo("wishlist"); }}>
                    <i className="bi bi-heart-fill"></i>
                    <span className="likes">{wishlist.length}</span>
                </a>
                <a href="#" className="icon" onClick={e => { e.preventDefault(); goTo("bag"); }}>
                    <i className="bi bi-bag-fill"></i>
                    <span className="bag">{bag.length}</span>
                </a>

                <div className="avatar">
                    <a href="#">
                        <img src={userImg} alt="User" />
                    </a>
                    <div className="user">
                        <span>{user?.email?.split("@")[0]}</span>
                        <a href="#" onClick={handleLogout}>Log out</a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;
