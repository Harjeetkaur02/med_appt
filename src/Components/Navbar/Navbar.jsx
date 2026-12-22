import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleClick = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <nav>
            <div className="nav__logo">
                <Link to="/">
                    StayHealthy <i className="fa fa-stethoscope"></i>
                </Link>
            </div>

            <div className="nav__icon" onClick={handleClick}>
                <i className={menuOpen ? "fa fa-times" : "fa fa-bars"}></i>
            </div>

            <ul className={menuOpen ? "nav__links active" : "nav__links"}>
                <li className="link"><Link to="/">Home</Link></li>
                <li className="link"><a href="#">Appointments</a></li>
                <li className="link"><a href="#">Health Blog</a></li>
                <li className="link"><a href="#">Reviews</a></li>
                <li className="link"><Link to="/signup" className="btn btn-outline">Sign Up</Link></li>
                <li className="link"><Link to="/login" className="btn btn-filled">Login</Link></li>
            </ul>
        </nav>
    );
};

export default Navbar;