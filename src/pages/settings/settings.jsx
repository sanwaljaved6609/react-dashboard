import React from 'react'
import { FaUserCircle, FaEnvelope, FaShieldAlt, FaBell } from 'react-icons/fa'

function Settings() {
    return (
        <div className="settings-page animate-fade-in">
            <h1 className="page-title">Settings</h1>
            
            <div className="settings-grid">
                <div className="settings-card glass-card">
                    <div className="settings-section">
                        <div className="section-header">
                            <FaUserCircle className="section-icon" />
                            <h3>Profile Settings</h3>
                        </div>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" defaultValue="John Doe" />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" defaultValue="john.doe@example.com" />
                        </div>
                        <button className="save-btn">Update Profile</button>
                    </div>
                </div>

                <div className="settings-card glass-card">
                    <div className="settings-section">
                        <div className="section-header">
                            <FaShieldAlt className="section-icon" />
                            <h3>Security</h3>
                        </div>
                        <div className="form-group">
                            <label>Current Password</label>
                            <input type="password" placeholder="••••••••" />
                        </div>
                        <div className="form-group">
                            <label>New Password</label>
                            <input type="password" placeholder="••••••••" />
                        </div>
                        <button className="save-btn secondary">Change Password</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings
