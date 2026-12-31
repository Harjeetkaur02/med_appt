import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [email, setEmail] = useState("");
    const navigate = useNavigate();


    useEffect(() => {
        const storedEmail = sessionStorage.getItem("email");
        if (storedEmail) {
            setEmail(storedEmail);
        }
    }, []);


    const userName = email.split("@")[0];

    const handleLogout = () => {
        sessionStorage.removeItem("auth-token");
        sessionStorage.removeItem("name");
        sessionStorage.removeItem("phone");
        sessionStorage.removeItem("email");
        setEmail("");
        setMenuOpen(false);
        navigate("/");
        window.location.reload();
    };

    return (
        <nav>
            <div className="nav__logo">
                <Link to="/">
                    StayHealthy <i className="fa fa-stethoscope"></i>
                </Link>
            </div>

            <div className="nav__icon" onClick={() => setMenuOpen(!menuOpen)}>
                <i className={menuOpen ? "fa fa-times" : "fa fa-bars"}></i>
            </div>

            <ul className={menuOpen ? "nav__links active" : "nav__links"}>
                <li className="link"><Link to="/">Home</Link></li>
                <li className="link"><Link to="/booking-consultation">Appointments</Link></li>
                <li className="link"><a href="#">Health Blog</a></li>
                <li className="link"><Link to="/reviews">Reviews</Link></li>

                {email ? (
                    <>
                        <li className="link welcome-user" onClick={() => setShowDropdown(!showDropdown)}>
                            Welcome, {userName} <i className="fa fa-caret-down"></i>
                            {showDropdown && (
                                <ul className="dropdown-menu">
                                    <li><Link to="/profile" onClick={() => setShowDropdown(false)}>Your Profile</Link></li>
                                    <li><Link to="/reports" onClick={() => setShowDropdown(false)}>Your Reports</Link></li>
                                </ul>
                            )}
                        </li>
                        <li className="link">
                            <button className="logout-btn" onClick={handleLogout}>Logout</button>
                        </li>
                    </>
                ) : (
                    <>
                        <li className="link"><Link to="/signup" className="btn btn-outline">Sign Up</Link></li>
                        <li className="link"><Link to="/login" className="btn btn-filled">Login</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

export default Navbar;