import React from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div>
            <header id="header" className="header d-flex align-items-center sticky-top">
                <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">

                    {/* Logo */}
                    <Link to="/" className="logo d-flex align-items-center">
                        <img src="/src/assets/img/logo.png" width="200" alt="Logo" />
                    </Link>

                    {/* Navbar */}
                    <nav id="navmenu" className="navmenu">
                        <ul>
                            <li><Link to="/" className="active">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/cabs">Cabs</Link></li>
                            <li><Link to="/destination">Destination</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/signup">Sign-up</Link></li>
                        </ul>
                        <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
                    </nav>
                </div>
            </header>

            {/* Outlet for child pages */}
            <main>
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
