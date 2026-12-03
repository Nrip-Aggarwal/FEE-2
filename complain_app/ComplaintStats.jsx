import React from 'react';

function ComplaintStats({ complaints }) {
    const total = complaints.length;

    const pending = complaints.filter(
        item => item.status === 'Pending'
    ).length;

    const progress = complaints.filter(
        item => item.status === 'In Progress'
    ).length;

    const resolved = complaints.filter(
        item => item.status === 'Resolved'
    ).length;

    return (
        <div className="stats-grid">

            <div className="stat-card total">
                <div className="stat-icon">📊</div>
                <p>Total Complaints</p>
                <h2>{total}</h2>
            </div>

            <div className="stat-card pending">
                <div className="stat-icon">⏳</div>
                <p>Pending</p>
                <h2>{pending}</h2>
            </div>

            <div className="stat-card progress">
                <div className="stat-icon">🔄</div>
                <p>In Progress</p>
                <h2>{progress}</h2>
            </div>

            <div className="stat-card resolved">
                <div className="stat-icon">✓</div>
                <p>Resolved</p>
                <h2>{resolved}</h2>
            </div>

        </div>
    );
}

export default ComplaintStats;