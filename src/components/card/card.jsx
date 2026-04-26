import React from 'react'
import '../../styles/card.css';

function Card({ title, value, icon: Icon, trend, trendValue, color }) {
    const isPositive = trend === 'up';

    return (
        <div className="card glass-card animate-fade-in" style={{ borderTop: `4px solid ${color || 'var(--primary)'}` }}>
            <div className="card-header">
                <div className="card-title-container">
                    <span className="card-title">{title}</span>
                </div>
                {Icon && (
                    <div className="card-icon-container" style={{ background: `${color}20`, color: color }}>
                        <Icon className="card-icon" />
                    </div>
                )}
            </div>

            <div className="card-body">
                <h2 className="card-value">{value}</h2>
                {trend && (
                    <div className={`card-trend ${trend}`}>
                        <span className="trend-icon">{isPositive ? '↑' : '↓'}</span>
                        <span className="trend-value">{trendValue}</span>
                        <span className="trend-label">vs last month</span>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Card