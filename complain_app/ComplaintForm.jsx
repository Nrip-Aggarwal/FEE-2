import React, { useState } from 'react';

function ComplaintForm({ addComplaint, currentStudent }) {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Classroom');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Low');

    function handleSubmit(e) {
        e.preventDefault();

        if (description.trim().length < 20) {
            alert('Description must contain at least 20 characters');
            return;
        }

        addComplaint({
            id: Date.now(),
            studentName: currentStudent,
            title,
            category,
            description,
            priority,
            status: 'Pending',
            date: new Date().toISOString()
        });

        setTitle('');
        setCategory('Classroom');
        setDescription('');
        setPriority('Low');
    }

    return (
        <div className="form-card">
            <div className="card-heading">
                <div className="heading-icon">✍️</div>
                <div>
                    <h2>Submit a Complaint</h2>
                    <p>Tell us what needs attention</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>

                <label>Student Name</label>
                <input value={currentStudent} disabled />

                <label>Complaint Title</label>
                <input
                    type="text"
                    placeholder="Enter complaint title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />

                <label>Category</label>
                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option>Classroom</option>
                    <option>Lab</option>
                    <option>Wi-Fi</option>
                    <option>Washroom</option>
                    <option>Other</option>
                </select>

                <label>Description</label>
                <textarea
                    placeholder="Describe your problem in detail (minimum 20 characters)"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                    rows="5"
                />

                <div className="character-count">
                    {description.trim().length}/20 minimum characters
                </div>

                <label>Priority</label>
                <select
                    value={priority}
                    onChange={e => setPriority(e.target.value)}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <button className="submit-btn" type="submit">
                    + Submit Complaint
                </button>

            </form>
        </div>
    );
}

export default ComplaintForm;