import React from 'react';

function ComplaintCard({
    complaint,
    updateStatus,
    deleteComplaint,
    isAdmin
}) {

    return (
        <div className="complaint-card">

            <div className="complaint-top">

                <div>
                    <span className="category-tag">
                        {complaint.category}
                    </span>

                    <h3>{complaint.title}</h3>
                </div>

                <span className={`priority ${complaint.priority.toLowerCase()}`}>
                    {complaint.priority}
                </span>

            </div>

            <p className="description">
                {complaint.description}
            </p>

            <div className="complaint-info">
                <span>👤 {complaint.studentName}</span>

                <span>
                    🕒 {new Date(complaint.date).toLocaleDateString()}
                </span>
            </div>

            <div className="status-row">

                <span className={`status ${complaint.status.toLowerCase().replace(' ', '-')}`}>
                    {complaint.status}
                </span>

                {isAdmin && (
                    <select
                        value={complaint.status}
                        disabled={complaint.status === 'Resolved'}
                        onChange={e =>
                            updateStatus(complaint.id, e.target.value)
                        }
                    >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                    </select>
                )}

            </div>

            {isAdmin && (
                <button
                    className="delete-btn"
                    onClick={() => deleteComplaint(complaint.id)}
                >
                    Delete Complaint
                </button>
            )}

        </div>
    );
}

export default ComplaintCard;