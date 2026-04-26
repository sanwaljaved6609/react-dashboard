import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
    FaChartPie,
    FaUsers,
    FaCog,
    FaHome,
    FaSignOutAlt,
    FaRegBell
} from 'react-icons/fa'
import '../../styles/sidebar.css';

function Sidebar() {
    const location = useLocation();

    const menuItems = [
        { path: '/dashboard', icon: FaHome, label: 'Dashboard' },
        { path: '/analytics', icon: FaChartPie, label: 'Analytics' },
        { path: '/users', icon: FaUsers, label: 'Users' },
        { path: '/settings', icon: FaCog, label: 'Settings' },
    ];

    return (
        <div className="sidebar shadow-lg">
            <div className="sidebar-brand">
                <div className="brand-logo">G</div>
                <h2 className="brand-name">Antigravity</h2>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <p className="section-label">Main Menu</p>
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <item.icon className="nav-icon" />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>
            </nav>

            <div className="sidebar-footer">
                <button className="logout-btn">
                    <FaSignOutAlt className="nav-icon" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}

export default Sidebar