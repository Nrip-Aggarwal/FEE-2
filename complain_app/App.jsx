import React, { useState, useEffect, useMemo } from 'react';

import Login from './components/Login';
import ComplaintForm from './components/ComplaintForm';
import ComplaintList from './components/ComplaintList';
import ComplaintFilters from './components/ComplaintFilters';
import ComplaintStats from './components/ComplaintStats';

import './App.css';

function App() {

    const [user, setUser] = useState(null);

    const [complaints, setComplaints] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('complaints')) || [];
        } catch {
            return [];
        }
    });

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [priority, setPriority] = useState('All');

    useEffect(() => {
        localStorage.setItem('complaints', JSON.stringify(complaints));
    }, [complaints]);

    function addComplaint(complaint) {
        setComplaints(prev => [complaint, ...prev]);
    }

    function updateStatus(id, newStatus) {
        setComplaints(prev =>
            prev.map(item => {
                if (item.id === id && item.status !== 'Resolved') {
                    return { ...item, status: newStatus };
                }

                return item;
            })
        );
    }

    function deleteComplaint(id) {
        if (window.confirm('Delete this complaint?')) {
            setComplaints(prev =>
                prev.filter(item => item.id !== id)
            );
        }
    }

    const filteredComplaints = useMemo(() => {

        return complaints
            .filter(item => {

                const studentMatch =
                    user.role === 'Admin' ||
                    item.studentName === user.name;

                const nameMatch =
                    item.studentName.toLowerCase().includes(search.toLowerCase());

                const categoryMatch =
                    category === 'All' || item.category === category;

                const priorityMatch =
                    priority === 'All' || item.priority === priority;

                return studentMatch && nameMatch &&
                    categoryMatch && priorityMatch;
            })
            .sort((a, b) => new Date(b.date) - new Date(a.date));

    }, [complaints, user, search, category, priority]);

    if (!user) {
        return <Login onLogin={setUser} />;
    }

    const isAdmin = user.role === 'Admin';

    return (
        <div className="app">

            <nav className="navbar">

                <div className="logo">
                    <span className="logo-icon">C</span>
                    CampusCare
                </div>

                <div className="profile">
                    <div className="avatar">
                        {user.name.charAt(0)}
                    </div>

                    <div>
                        <strong>{user.name}</strong>
                        <small>{user.role}</small>
                    </div>

                    <button
                        className="logout-btn"
                        onClick={() => {
                            setUser(null);
                            setSearch('');
                            setCategory('All');
                            setPriority('All');
                        }}
                    >
                        Logout
                    </button>
                </div>

            </nav>

            <main className="container">

                <section className="welcome">
                    <div>
                        <p className="eyebrow">
                            {isAdmin ? 'ADMIN PORTAL' : 'STUDENT PORTAL'}
                        </p>

                        <h1>
                            Welcome, {user.name}
                        </h1>

                        <p className="subtitle">
                            {isAdmin
                                ? 'Manage and track all student complaints.'
                                : 'Submit and track your complaints.'}
                        </p>
                    </div>

                    <div className="welcome-icon">📋</div>
                </section>

                <ComplaintStats complaints={filteredComplaints} />

                <div className="main-grid">

                    { !isAdmin && (
                        <section className="form-section">
                            <ComplaintForm
                                addComplaint={addComplaint}
                                currentStudent={user.name}
                            />
                        </section>
                    )}

                    <section className="dashboard-section">

                        <div className="section-heading">
                            <div>
                                <h2>
                                    {isAdmin ? 'All Complaints' : 'My Complaints'}
                                </h2>

                                <p>
                                    {isAdmin
                                        ? 'View complaints submitted by all students.'
                                        : 'View complaints submitted by you.'}
                                </p>
                            </div>

                            <span className="count-badge">
                                {filteredComplaints.length} Complaints
                            </span>
                        </div>

                        <ComplaintFilters
                            search={search}
                            setSearch={setSearch}
                            category={category}
                            setCategory={setCategory}
                            priority={priority}
                            setPriority={setPriority}
                            isAdmin={isAdmin}
                        />

                        <ComplaintList
                            complaints={filteredComplaints}
                            updateStatus={updateStatus}
                            deleteComplaint={deleteComplaint}
                            isAdmin={isAdmin}
                        />

                    </section>

                </div>

            </main>

        </div>
    );
}

export default App;