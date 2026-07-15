import { useState } from 'react';
import './Login.css';

const VALID_CREDENTIALS = {
  email: 'Nailo@gmail.com',
  username: 'Nailo',
  password: 'Nailo@123'
};

function Login({ onRegisterClick }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const clearForm = () => {
    setIdentifier('');
    setPassword('');
    setMessage('');
    setMessageType('');
  };

  const validateFields = () => {
    if (!identifier.trim() || !password.trim()) {
      setMessage('Please enter your email/username and password.');
      setMessageType('error');
      return false;
    }
    return true;
  };

  const checkCredentials = () => {
    const normalized = identifier.trim().toLowerCase();
    const validEmail = normalized === VALID_CREDENTIALS.email;
    const validUser = normalized === VALID_CREDENTIALS.username;
    return (validEmail || validUser) && password === VALID_CREDENTIALS.password;
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setMessage('');
    setMessageType('');

    if (!validateFields()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const success = checkCredentials();
      if (success) {
        setMessage(`Welcome back, ${identifier.trim()}!`);
        setMessageType('success');
      } else {
        setMessage('Invalid credentials. Please try again or register a new account.');
        setMessageType('error');
      }
    }, 2200);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">CITY PMS Login</h2>
        <p className="login-subtitle">Access placement dashboards, student records, and company details.</p>

        <form className="login-form" onSubmit={handleLogin}>
          <label className="login-label">Email / Username</label>
          <input
            type="text"
            className="login-input"
            placeholder="Enter email or username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            disabled={isLoading}
          />

          <label className="login-label">Password</label>
          <div className="login-password-row">
            <input
              type={showPassword ? 'text' : 'password'}
              className="login-input login-password-input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="login-actions-row">
            <button className="login-button" type="submit" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
            <button className="clear-button" type="button" onClick={clearForm} disabled={isLoading}>
              Clear
            </button>
          </div>

          <div className="login-meta-row">
            <button type="button" className="login-link" disabled={isLoading}>
              Forgot Password?
            </button>
            <button type="button" className="login-link" onClick={onRegisterClick} disabled={isLoading}>
              Register
            </button>
          </div>
        </form>

        {message && (
          <div className={`login-message ${messageType}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
