import React from 'react'
import { FaChartBar, FaChartLine, FaChartArea } from 'react-icons/fa'

function Analytics() {
    return (
        <div className="analytics-page animate-fade-in">
            <h1 className="page-title">Product Analytics</h1>
            
            <div className="analytics-grid">
                <div className="analytics-card glass-card">
                    <div className="card-header">
                        <h3>Revenue Overview</h3>
                        <FaChartLine className="header-icon" />
                    </div>
                    <div className="mock-chart-container">
                        {/* CSS-based mock chart bars */}
                        <div className="chart-bar" style={{ height: '40%' }}></div>
                        <div className="chart-bar" style={{ height: '60%' }}></div>
                        <div className="chart-bar" style={{ height: '50%' }}></div>
                        <div className="chart-bar" style={{ height: '80%' }}></div>
                        <div className="chart-bar" style={{ height: '70%' }}></div>
                        <div className="chart-bar" style={{ height: '90%' }}></div>
                    </div>
                    <div className="chart-labels">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                    </div>
                </div>

                <div className="analytics-card glass-card">
                    <div className="card-header">
                        <h3>User Growth</h3>
                        <FaChartArea className="header-icon" />
                    </div>
                    <div className="area-chart-mock">
                        <svg viewBox="0 0 400 150" className="mock-svg">
                            <path 
                                d="M0,150 L0,100 C50,80 150,120 200,60 C250,40 350,20 400,10 L400,150 Z" 
                                fill="var(--primary-glow)"
                                stroke="var(--primary)"
                                strokeWidth="3"
                            />
                        </svg>
                    </div>
                    <div className="chart-stats">
                        <div className="stat-item">
                            <span className="stat-val">+24%</span>
                            <span className="stat-label">Organic</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-val">+12%</span>
                            <span className="stat-label">Referral</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="secondary-analytics glass-card">
                <h3>Regional Distribution</h3>
                <div className="distribution-list">
                    <div className="dist-item">
                        <span>USA</span>
                        <div className="progress-bg"><div className="progress-bar" style={{ width: '65%' }}></div></div>
                        <span>65%</span>
                    </div>
                    <div className="dist-item">
                        <span>Europe</span>
                        <div className="progress-bg"><div className="progress-bar" style={{ width: '25%' }}></div></div>
                        <span>25%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics
