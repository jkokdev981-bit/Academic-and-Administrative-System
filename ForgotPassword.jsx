import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './ForgotPassword.css';


const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const sendResetLink = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email.');
      return;
    }

    // Fetch users from localStorage and check if email exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find((user) => user.email === email);

    if (!existingUser) {
      setError('Email not found!');
      return;
    }

    // Prepare params for EmailJS template
    const templateParams = {
      user_name: email.split('@')[0],
      user_email: email,
      reset_link: `http://localhost:5173/reset-password?email=${encodeURIComponent(email)}`,
    };

    // Send email via EmailJS
    emailjs.send('service_2t1ymvi', 'template_o4sb8kj', templateParams, 'lQRGpXH7kzlhEAPhv')
      .then(() => {
        setSuccess('Password reset link sent to your email!');
        setTimeout(() => navigate('/login'), 2500);
      })
      .catch(() => {
        setError('Failed to send email. Please try again.');
      });
  };

  return (
    <div className="forgot-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="forgot-box">
        <h1 className="forgot-title">Forgot Password</h1>
        <p className="forgot-instruction">
          Enter your registered email and we’ll send you a link to reset your password.
        </p>
        {error && <div className="forgot-error" role="alert">{error}</div>}
        {success && <div className="forgot-success" role="status">{success}</div>}
        <form onSubmit={sendResetLink}>
          <input
            type="email"
            name="email"
            placeholder="Registered Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Registered Email"
          />
          <button type="submit" className="forgot-button">Send Reset Link</button>
          <p className="back-login">
            Remembered your password?{' '}
            <span
              onClick={() => navigate('/login')}
              style={{ cursor: 'pointer', color: '#00f0ff' }}
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') navigate('/login'); }}
              role="button"
              aria-label="Go to login"
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
