import React from 'react';

function ComplaintFilters({
    search,
    setSearch,
    category,
    setCategory,
    priority,
    setPriority,
    isAdmin
}) {

    return (
        <div className="filters">

            {isAdmin && (
                <input
                    type="text"
                    placeholder="Search student..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            )}

            <select
                value={category}
                onChange={e => setCategory(e.target.value)}
            >
                <option value="All">All Categories</option>
                <option>Classroom</option>
                <option>Lab</option>
                <option>Wi-Fi</option>
                <option>Washroom</option>
                <option>Other</option>
            </select>

            <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
            >
                <option value="All">All Priorities</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

        </div>
    );
}

export default ComplaintFilters;