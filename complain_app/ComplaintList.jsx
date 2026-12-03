import React from 'react';
import ComplaintCard from './ComplaintCard';

function ComplaintList({
    complaints,
    updateStatus,
    deleteComplaint,
    isAdmin
}) {

    return (
        <div className="complaint-list">

            {complaints.length === 0 ? (

                <div className="empty-state">
                    <div className="empty-icon">📭</div>
                    <h3>No complaints found</h3>
                    <p>There are no complaints to display.</p>
                </div>

            ) : (

                complaints.map(complaint => (
                    <ComplaintCard
                        key={complaint.id}
                        complaint={complaint}
                        updateStatus={updateStatus}
                        deleteComplaint={deleteComplaint}
                        isAdmin={isAdmin}
                    />
                ))

            )}

        </div>
    );
}

export default ComplaintList;