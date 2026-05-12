import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';
import { imgurl } from '../lib';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-container">
            <nav className="landing-nav">
                <div className="nav-logo">
                    <img src={imgurl + "logo.png"} alt="Micro Task Hub" />
                    <span>Micro Task Hub</span>
                </div>
                <div className="nav-actions">
                    <button className="btn-secondary" onClick={() => navigate('/auth', { state: { isSignin: true } })}>Sign In</button>
                    <button className="btn-primary" onClick={() => navigate('/auth', { state: { isSignin: false } })}>Get Started</button>
                </div>
            </nav>

            <main className="landing-main">
                <section className="hero-section">
                    <div className="hero-content">
                        <h1>Unlock Your Potential with <span className="highlight">Micro Task Hub</span></h1>
                        <p>The ultimate platform for managing, executing, and scaling micro-tasks with precision and ease. Join a community of achievers today.</p>
                        <div className="hero-btns">
                            <button className="btn-primary-lg" onClick={() => navigate('/auth', { state: { isSignin: false } })}>Join Now</button>
                            <button className="btn-secondary-lg" onClick={() => {
                                document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
                            }}>Learn More</button>
                        </div>
                    </div>
                    <div className="hero-visual">
                        <div className="glass-card">
                            <img src={imgurl + "user.png"} alt="User" className="floating-icon icon-1" />
                            <img src={imgurl + "padlock.png"} alt="Security" className="floating-icon icon-2" />
                            <div className="stats-bubble">
                                <span>Active Tasks</span>
                                <strong>1,284</strong>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="about" className="about-section">
                    <div className="section-header">
                        <h2>Why Choose Micro Task Hub?</h2>
                        <p>Experience a streamlined workflow designed for modern task management.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🚀</div>
                            <h3>Fast Execution</h3>
                            <p>Get your tasks done in record time with our optimized micro-task engine.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🛡️</div>
                            <h3>Secure Platform</h3>
                            <p>Your data and tasks are protected by industry-leading security protocols.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">👥</div>
                            <h3>Role Management</h3>
                            <p>Sophisticated role-based access control for teams of all sizes.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">📊</div>
                            <h3>Real-time Stats</h3>
                            <p>Monitor your progress and productivity with dynamic dashboards.</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="landing-footer">
                <p>© 2026 Micro Task Hub. Built for Excellence.</p>
                <div className="footer-links">
                    <span>Privacy Policy</span>
                    <span>Terms of Service</span>
                    <span>Contact Us</span>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
