import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'Student',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agree, setAgree] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, email, username, password, confirmPassword, role } = formData;

    if (!agree) {
      toast.error("You must agree to the terms before continuing.");
      return;
    }

    if (!fullName || !email || !username || !password || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long!");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some((user) => user.username === username)) {
      toast.error("Username already exists!");
      return;
    }

    if (users.some((user) => user.email === email)) {
      toast.error("Email is already registered!");
      return;
    }

    const newUser = { fullName, email, username, password, role };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    toast.success("Signup successful!");
    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <div className="signup-container">
      <ToastContainer />
      <div className="signup-left">
        <div className="signup-form-box">
          <h1 className="signup-title">Academic & Administrative System</h1>
          <h2 className="signup-subtitle">Sign Up</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
            />

            {/* Password */}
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

            {/* Confirm Password */}
            <div className="password-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <span
                className="toggle-eye"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                title={showConfirmPassword ? "Hide Password" : "Show Password"}
              >
                {showConfirmPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
              </span>
            </div>

            <select name="role" value={formData.role} onChange={handleChange}>
              <option>Student</option>
              <option>Faculty</option>
              <option>Admin</option>
            </select>

            <div className="agree-checkbox">
              <input
                type="checkbox"
                id="agree"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <label htmlFor="agree">
                By continuing, I agree to the <span className="highlight">Terms of Use</span> & <span className="highlight">Privacy Policy</span> and I am above 18 years old.
              </label>
            </div>

            <button type="submit" className="signup-button">Sign Up</button>

            <div className="signup-extras">
              Already have an account? <span onClick={() => navigate('/login')}>Login</span>
            </div>
          </form>
        </div>
      </div>

      <div className="signup-right">
        <h1>Welcome Aboard!</h1>
        <p>Join us to access your academic dashboard and manage your profile with ease.</p>
        <p className="login-text">
          Returning user? <span onClick={() => navigate('/login')}>Login here</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
