import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle, FaGithub, FaFacebook } from 'react-icons/fa'
import "../../styles/auth.css";


export default function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div className="auth-container">
            <div className="auth-card animate-fade-in">
                <div className="auth-header">
                    <h2>Welcome Back</h2>
                    <p>Enter your credentials to access your account</p>
                </div>

                <form className="auth-input-group" onSubmit={handleLogin}>
                    <input className="auth-input" type="email" placeholder="Email Address" required />
                    <input className="auth-input" type="password" placeholder="Password" required />

                    <div className="forgot-password">
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>

                    <button className="auth-btn" type="submit">Sign In</button>
                </form>

                <div className="divider">Or continue with</div>

                <div className="social-auth">
                    <button className="social-btn"><FaGoogle /> Google</button>
                    <button className="social-btn"><FaGithub /> GitHub</button>
                    <button className="social-btn"><FaFacebook /> Facebook</button>
                </div>

                <div className="auth-link">
                    Don't have an account? <Link to="/register">Create one</Link>
                </div>
            </div>
        </div>
    );
}