import React from 'react'
import Sidebar from '../sidebar/sidebar'
import Navbar from '../navbar/navbar'
import '../../styles/dashboard.css'

function Layout({ children }) {
    return (
        <div className="dashboard-layout">
            <Sidebar />
            <div className="main-container">
                <Navbar />
                <main className="content-area">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default Layout
