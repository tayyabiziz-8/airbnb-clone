import { React, useState } from "react";
import "../styles/NavBar.css";
import { FaAirbnb, FaGlobe, FaSearch, FaBars, FaQuestionCircle} from "react-icons/fa";
import { Link, NavLink } from "react-router";

const Navbar = () => {

  const [menu_state, setMenu] = useState(false);
  const toggleMenu = () => {
    setMenu(prev => !prev);
  };

  return (
    <nav className="navbar">
        <div className="navbar-top">
            <div className="navbar-left">
                <Link to="/" className="logo">
                    <FaAirbnb className="logo-icon" />
                    <p>airbnb</p>
                </Link>
            </div>


            <div className="navbar-center">
                <NavLink to="/" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
                    Homes
                </NavLink>

                <NavLink to="/experiences" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
                    Experiences
                </NavLink>

                <NavLink to="/services" className={({ isActive }) => isActive ? "nav-btn active" : "nav-btn"}>
                    Services
                </NavLink>
            </div>

            <div className="navbar-right">
                <button className="host-btn">Become a host</button>

                <button className="icon-btn">
                    <FaGlobe />
                </button>
                    <button className="icon-btn" onClick={() => toggleMenu()}>
                        <FaBars />
                    </button>
                    {menu_state && (
                        <div className="menu">
                            <div className="menu-item">
                                <FaQuestionCircle className="mt-0.5"/> 
                                <a className="ml-1">
                                    Help Center
                                </a>
                            </div>
                            <hr className="mx-auto mb-1 w-28 text-gray-300" />
                            <div className="menu-item-2">Become a host</div>
                            <div className="menu-item-2">Refer a host</div>
                            <div className="menu-item-2">Find a co-host</div>
                            <div className="menu-item-2">Gift cards</div>
                            <hr className="mx-auto mt-1 w-28 text-gray-300" />
                            <div className="menu-item-3">Log in or Sign up</div>
                        </div>
                    )}
            </div>
        </div>

        <div className="search-container">
            <div className="search-pill">
                <div className="search-item">
                    <span className="label">Where</span>
                    <span className="value">Search destinations</span>
                </div>

                <div className="divider"></div>

                <div className="search-item">
                    <span className="label">When</span>
                    <span className="value">Add dates</span>
                </div>

                <div className="divider"></div>

                <div className="search-item guests">
                    <span className="label">Who</span>
                    <span className="value">Add guests</span>
                </div>
                <button className="search-btn">
                    <FaSearch />
                </button>
            </div>
        </div>
    </nav>
  );
};

export default Navbar;