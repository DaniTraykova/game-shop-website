import React, {useState, useRef, useContext} from "react"
import {AppContext} from "../App"
import {useAuth} from "../context/AuthContext"
import "./main.css"
import SideMenu from "../components/SideMenu"
import Header from "./Header"
import Home from "./Home"
import Categories from "./Categories"
import WishList from "./WishList"
import Bag from "./Bag"
import MyLibrary from "./MyLibrary"
import AdminGames from "./AdminGames"

function Main() {
  const {games, wishlist, library, bag} = useContext(AppContext);
  const {isAdmin} = useAuth();
  const [active, setActive] = useState(false);
  const [current, setCurrent] = useState("home");
  const homeRef = useRef();
  const categoriesRef = useRef();
  const wishlistRef = useRef();
  const bagRef = useRef();
  const myLibraryRef = useRef();
  const adminRef = useRef();

  const sections = [
    { name: "home", ref: homeRef },
    { name: "categories", ref: categoriesRef },
    { name: "wishlist", ref: wishlistRef },
    { name: "bag", ref: bagRef },
    { name: "mylibrary", ref: myLibraryRef },
    { name: "admin", ref: adminRef },
  ];

  const handleToggleActive = () => {
    setActive(!active);
  };

  const handleSectionActive = target => {
    sections.forEach(section => {
      const el = section.ref.current;
      if (!el) return; // admin секцията я няма за обикновени потребители
      el.classList.remove("active");
      if (el.id === target) el.classList.add("active");
    });
  };

// Отваря секция и от страничното меню, и от иконите горе (сърце / чанта)
const goTo = target => {
  setCurrent(target);
  handleSectionActive(target);
};


  return (
  <main>
    <SideMenu active={active} current={current} sectionActive={goTo}/>
    <div className={`banner ${active ? "active" : undefined}`}>
      <Header toggleActive={handleToggleActive} goTo={goTo}/>
      <div className = "container-fluid">
        {games.length > 0 && <Home games={games} reference={homeRef}/>}
        <Categories games={games} reference={categoriesRef}/>
        <WishList games={wishlist} reference={wishlistRef}/>
        <Bag games={bag} reference={bagRef}/>
        <MyLibrary games={library} reference={myLibraryRef}/>
        {isAdmin && <AdminGames reference={adminRef}/>}
      </div>
    </div>
  </main>
  );
}

export default Main
