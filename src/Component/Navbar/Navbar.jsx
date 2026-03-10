import React, { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo-bgRemove.png"; 

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={scrolled ? "navbar scrolled" : "navbar"}>
            <div className="logo container">
                <img src={logo} alt="Logo" className="mainLogo" />
            </div>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li><button className="btn">Contact Us</button></li>
            </ul>
        </nav>
    );
};

export default Navbar;