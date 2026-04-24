import React, { useState } from 'react'
import './Nav.css'
import { FiSearch, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";

function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div>
        <div className="promo-div">
            <p>Limited Time Offer! Get 20% Off All Purchases</p>
        </div>

        <div className="nav-content">
            <div className="hamburger" onClick={toggleMenu}>
                {isMenuOpen ? <FiX /> : <FiMenu />}
            </div>

            <div className="logo-container">
                <a href="/" className="logo">
                    Laser Med Spa
                </a>
            </div>

            <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                <li className="nav-item"><a href="#" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</a></li>
                <li className="nav-item"><a href="#" className="nav-link" onClick={() => setIsMenuOpen(false)}>Shop</a></li>
                <li className="nav-item"><a href="#" className="nav-link" onClick={() => setIsMenuOpen(false)}>Collection</a></li>
                <li className="nav-item"><a href="#" className="nav-link" onClick={() => setIsMenuOpen(false)}>Blog</a></li>
                <li className="nav-item"><a href="#" className="nav-link" onClick={() => setIsMenuOpen(false)}>Sale</a></li>
                <li className="nav-item"><a href="#" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            </ul>

            <div className="nav-icons">
                <button className="icon-btn">
                    <FiSearch />
                </button>

                <button className="icon-btn cart-btn">
                    <FiShoppingBag />
                    <span className="cart-count">0</span>
                </button>
            </div>
        </div>
    </div>
  )
}

export default Nav