import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'Student',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const { username, password, role } = formData;

    if (!agreeTerms) {
      setError("Please agree to the Terms of Use & Privacy Policy.");
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const matchedUser = users.find(
      (user) => user.username === username && user.password === password && user.role === role
    );

    if (!matchedUser) {
      setError("Invalid username, password, or role!");
      return;
    }

    localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));

    if (role === 'Admin') {
      localStorage.setItem('adminName', username);
    } else if (role === 'Faculty') {
      localStorage.setItem('facultyName', username);
    } else {
      localStorage.setItem('username', username);
    }

    setSuccess("Login successful!");

    setTimeout(() => {
      if (role === 'Admin') navigate('/admin-dashboard');
      else if (role === 'Faculty') navigate('/faculty-dashboard');
      else navigate('/student-dashboard');
    }, 1500);
  };

  return (
    <div className="login-container">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="login-left">
        <div className="login-form-box">
          <h1 className="login-title">Academic & Administrative System</h1>
          <h2 className="login-subtitle">Login</h2>

          <form onSubmit={handleSubmit}>
            {error && <div className="login-error" role="alert">{error}</div>}
            {success && <div className="login-success" role="status">{success}</div>}
            <input 
              type="text" 
              name="username" 
              placeholder="Username" 
              onChange={handleChange} 
              required 
            />

            {/* Password input with eye toggle */}
            <div className="password-wrapper">
              <input 
                type={showPassword ? "text" : "password"} 
                name="password" 
                placeholder="Password" 
                value={formData.password}
                onChange={handleChange} 
                required 
              />
              <span 
                className="toggle-eye" 
                onClick={() => setShowPassword(!showPassword)} 
                title={showPassword ? "Hide Password" : "Show Password"}
              >
                {showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
              </span>
            </div>

            <select name="role" value={formData.role} onChange={handleChange}>
              <option>Student</option>
              <option>Faculty</option>
              <option>Admin</option>
            </select>

            {/* Terms and Conditions Checkbox */}
            <div className="terms-checkbox">
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreeTerms}
                onChange={() => setAgreeTerms(!agreeTerms)}
              />
              <label htmlFor="agreeTerms">
                By continuing, I agree to the <span className="highlight">Terms of Use</span> & <span className="highlight">Privacy Policy</span>.
              </label>
            </div>

            <button type="submit" className="login-button">Login</button>
            <br/><br/>
            <div className="extras">
              <span className="forgot" onClick={() => navigate('/forgot-password')}>
                Forgot your password?
              </span>
            </div>
          </form>
        </div>
      </div>

      <div className="login-right">
        <h1>Welcome, Back</h1>
        <p>Access your personalized dashboard and manage your academics efficiently.</p>
        <p className="signup-text">
          Not a member? <span onClick={() => navigate('/signup')}>Sign up now</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
