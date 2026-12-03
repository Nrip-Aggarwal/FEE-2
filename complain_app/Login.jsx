import React, { useState } from 'react';

function Login({ onLogin }) {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');

    function handleLogin(e) {
        e.preventDefault();

        if (role === 'Admin') {
            if (username === 'admin' && password === 'admin123') {
                onLogin({
                    name: 'Administrator',
                    role: 'Admin'
                });
            } else {
                alert('Invalid Admin Login');
            }
        } else {
            if (username === 'student' && password === 'student123') {
                onLogin({
                    name: 'Nrip',
                    role: 'Student'
                });
            } else if (username === 'student2' && password === 'student123') {
                onLogin({
                    name: 'Aman',
                    role: 'Student'
                });
            } else {
                alert('Invalid Student Login');
            }
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">

                <h1>CampusCare</h1>
                <p>Complaint Management System</p>

                <form onSubmit={handleLogin}>

                    <label>Login As</label>

                    <select
                        value={role}
                        onChange={e => setRole(e.target.value)}
                    >
                        <option>Student</option>
                        <option>Admin</option>
                    </select>

                    <label>Username</label>

                    <input
                        type="text"
                        placeholder="Enter username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="submit-btn">
                        Login
                    </button>

                </form>

                <div className="login-details">
                    <p><b>Admin:</b> admin / admin123</p>
                    <p><b>Student:</b> student / student123</p>
                    <p><b>Student 2:</b> student2 / student123</p>
                </div>

            </div>
        </div>
    );
}

export default Login;