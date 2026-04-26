import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle, FaGithub } from 'react-icons/fa'
import "../../styles/auth.css";

export default function Register() {
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="auth-container">
            <div className="auth-card animate-fade-in">
                <div className="auth-header">
                    <h2>Create Account</h2>
                    <p>Join us to start managing your projects properly</p>
                </div>

                <form className="auth-input-group" onSubmit={handleRegister}>
                    <input className="auth-input" type="text" placeholder="Full Name" required />
                    <input className="auth-input" type="email" placeholder="Email Address" required />
                    <input className="auth-input" type="password" placeholder="Password" required />
                    <input className="auth-input" type="password" placeholder="Confirm Password" required />

                    <button className="auth-btn" type="submit">Get Started</button>
                </form>

                <div className="divider">Or sign up with</div>

                <div className="social-auth">
                    <button className="social-btn"><FaGoogle /> Google</button>
                    <button className="social-btn"><FaGithub /> GitHub</button>
                </div>

                <div className="auth-link">
                    Already have an account? <Link to="/">Sign In</Link>
                </div>
            </div>
        </div>
    );
}