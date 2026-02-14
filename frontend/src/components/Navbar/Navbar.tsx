import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../features/auth/context/AuthContext';
import './Navbar.css';

export const Navbar: React.FC = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) return null;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    Schedulr
                </Link>

                <div className="navbar-links">
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        Availability
                    </Link>
                    <Link
                        to="/bookings"
                        className={`nav-link ${location.pathname === '/bookings' ? 'active' : ''}`}
                    >
                        Bookings
                    </Link>
                </div>

                <div className="navbar-user">
                    <span className="user-name">{user?.name}</span>
                    <button onClick={logout} className="logout-button">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};
