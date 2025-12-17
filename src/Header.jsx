import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import Logo from "./img/Logo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const list = ["Home", "About", "Review", "Contact"];

  return (
    <header className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img src={Logo} alt="Logo" />
        </Link>
      </div>

      {/* Hamburger */}
      <div
        className={`menu-toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav Links */}
      <nav>
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {list.map((item) => (
            <li key={item}>
              <Link
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
