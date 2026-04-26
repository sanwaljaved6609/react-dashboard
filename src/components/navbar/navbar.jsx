import React from 'react'
import { FaSearch, FaRegBell, FaChevronDown } from 'react-icons/fa'
import '../../styles/navbar.css';

function Navbar() {
    return (
        <div className="navbar glass">
            <div className="navbar-search">
                <FaSearch className="search-icon" />
                <input type="text" placeholder="Search for analytics, users, settings..." />
            </div>

            <div className="navbar-actions">
                <div className="notification-badge">
                    <FaRegBell className="action-icon" />
                    <span className="badge-dot"></span>
                </div>

                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <div className="user-info">
                        <span className="user-name">John Doe</span>
                        <span className="user-role">Administrator</span>
                    </div>
                    <FaChevronDown className="dropdown-icon" />
                </div>
            </div>
        </div>
    );
}

export default Navbar