import React from "react"
import "./sideMenu.css"
import navListData from "../data/navListData";
import NavListItem from "./NavListItem";
import socialListData from "../data/socialListData";
import { useAuth } from "../context/AuthContext";


function SideMenu({ active, current, sectionActive }) {
  const { isAdmin } = useAuth();
  const navData = navListData.map(item => ({ ...item, active: item.target === current }));

  const handleNavOnClick = (id, target) => {
    sectionActive(target);
  };

  return (
      <div className={`sideMenu ${active ? "active" : ""}`}>
        <a href="#" className="logo">
        <i className="bi bi-controller"></i>
        <span className="brand">Play</span>
        </a>

        <ul className="nav">
          {navData
            .filter(item => !item.adminOnly || isAdmin)
            .map(item => (
               <NavListItem key={item.id} item={item} navOnClick={handleNavOnClick}/>
          ))}
        </ul>

        <ul className="social">
          {socialListData.map((item) => (
            <li key={item.id}>
              <a href={item.href} className={item.className}>
                <i className={`bi ${item.icon}`}></i>
              </a>
            </li>
          ))}
        </ul>
    </div>
  );
}

export default SideMenu
