import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await login(formData);
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
        } catch (error) {
            alert('Invalid credentials');
            console.error(error);
        }
    };

    return (
        <div className="form-container">
            <h1>Sign In</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-primary btn-block">Sign In</button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                <Link to="/forgot-password">Forgot Password?</Link>
            </p>
             <p style={{ textAlign: 'center', marginTop: '1rem' }}>
                New User? <Link to="/register">Register Here</Link>
            </p>
        </div>
    );
};

export default Login;