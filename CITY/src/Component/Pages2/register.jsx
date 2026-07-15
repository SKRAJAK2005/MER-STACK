import { useState } from "react";
import './Register.css';

function Register({ onSuccess }) {
  const [fullName, setFullName] = useState("");
  const [skill, setSkill] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const hasDetails = fullName.trim() || skill.trim() || email.trim() || password.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !skill || !email || !password) {
      setMessage("Please enter name, skill, email and password.");
      return;
    }
    if (fullName.trim().length < 2) {
      setMessage("Please enter a valid name (at least 2 characters).");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("Registered successfully. Redirecting to dashboard...");
    console.log({ fullName, skill, email, password });
    setEmail("");
    setPassword("");
    setFullName("");
    setSkill("");

    if (onSuccess) {
      setTimeout(() => onSuccess(), 700);
    }
  };

  return (
    <div className="reg-page">
      <div className="reg-card">
        <h1 className="reg-title">CITY Placement Management System Registration</h1>

        <form className="reg-form" onSubmit={handleSubmit}>
          <label className="reg-label">Full Name</label>
          <input
            className="reg-input"
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <label className="reg-label">Skills</label>
          <input
            className="reg-input"
            type="text"
            placeholder="Enter your skills"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
          />

          <label className="reg-label">Email</label>
          <input
            className="reg-input"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="reg-label">Password</label>
          <input
            className="reg-input"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="reg-button" type="submit">Register</button>
        </form>

        {hasDetails && (
          <div className="reg-preview">
            <h3 className="reg-preview-title">Preview live</h3>
            <div className="reg-preview-item">
              <span>Name</span>
              <strong>{fullName || "—"}</strong>
            </div>
            <div className="reg-preview-item">
              <span>Skills</span>
              <strong>{skill || "—"}</strong>
            </div>
            <div className="reg-preview-item">
              <span>Email</span>
              <strong>{email || "—"}</strong>
            </div>
            <div className="reg-preview-item">
              <span>Password</span>
              <strong>{password ? "••••••" : "—"}</strong>
            </div>
          </div>
        )}

        {message && <div className="reg-message">{message}</div>}
      </div>
    </div>
  );
}

export default Register;