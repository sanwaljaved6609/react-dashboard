import React from 'react'
import Card from '../../components/card/card'
import { FaUsers, FaDollarSign, FaRocket, FaUserPlus, FaEllipsisH } from 'react-icons/fa'
import '../../styles/dashboard.css';

function Dashboard() {
    return (
        <div className="dashboard-content animate-fade-in">
            <div className="content-header">
                <div>
                    <h1 className="page-title">General Overview</h1>
                    <p className="page-subtitle">Welcome back, John! Here's what's happening with your projects today.</p>
                </div>
                <button className="primary-btn">Generate Report</button>
            </div>

            <div className="cards-grid">
                <Card
                    title="Total Users"
                    value="12,431"
                    icon={FaUsers}
                    trend="up"
                    trendValue="+12.5%"
                    color="#6366f1"
                />
                <Card
                    title="Total Revenue"
                    value="$45,678"
                    icon={FaDollarSign}
                    trend="up"
                    trendValue="+8.2%"
                    color="#10b981"
                />
                <Card
                    title="Active Projects"
                    value="42"
                    icon={FaRocket}
                    trend="down"
                    trendValue="-3.1%"
                    color="#a855f7"
                />
                <Card
                    title="New Signups"
                    value="1,243"
                    icon={FaUserPlus}
                    trend="up"
                    trendValue="+18.4%"
                    color="#22d3ee"
                />
            </div>

            <div className="dashboard-sections">
                <div className="recent-activity glass-card">
                    <div className="section-header">
                        <h3>Recent Activity</h3>
                        <FaEllipsisH className="more-icon" />
                    </div>
                    <div className="activity-list">
                        {[1, 2, 3, 4].map(idx => (
                            <div key={idx} className="activity-item">
                                <div className="activity-dot"></div>
                                <div className="activity-info">
                                    <p className="activity-text"><strong>New User</strong> has registered to the platform</p>
                                    <span className="activity-time">{idx * 5} mins ago</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="quick-stats glass-card">
                    <div className="section-header">
                        <h3>System Health</h3>
                    </div>
                    <div className="health-stats">
                        <div className="health-item">
                            <span>Server Load</span>
                            <div className="health-bar"><div className="bar-fill" style={{ width: '45%' }}></div></div>
                        </div>
                        <div className="health-item">
                            <span>Database</span>
                            <div className="health-bar"><div className="bar-fill" style={{ width: '12%', background: '#10b981' }}></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard