import { useState } from 'react';
import './App.css';

import Heading from './Component/Heading';
import Sidebar from './Component/Sidebar/sidebar';
import Footer from './Component/Footer/footer';
import Button from './Component/Button/button';
import Dashboard from './Component/pages/Dashboard';
import RegisterPage from './Component/pages/RegisterPage';
import LoginPage from './Component/pages/LoginPage';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'students':
        return (
          <div className="mid">
          <section className="view-panel">
            <h2 className="add-student">Add Student</h2>
            <div className="info-card">
              <h3>Student Form</h3>
              <form className="student-form" onSubmit={(e) => e.preventDefault()}>
                <label>Full Name:</label>
                <input className="info-input" type="text" placeholder="Enter Full Name" required />
                 
                <label>Branch:</label>
                <input className="info-input" type="text" placeholder="Enter Branch" required />
                 
                <label>Specialization:</label>
                <input className="info-input" type="text" placeholder="Enter Specialization" required />
                 
                <label>CGPA:</label>
                <input className="info-input" type="number" placeholder="Enter the Last CGPA" required />
                 
                <div className="student-form-actions">
                  <button className="submit-btn" type="submit">Submit</button>
                  <button className="reset-btn" type="reset">Reset</button>
                </div>
              </form>
            </div>
          </section>
          </div>
        );
      case 'companies':
        return (
          <section className="view-panel">
            <h2>Companies</h2>
            <p>View and manage company profiles and hiring details.</p>
            <div className="info-card">
              <h3>Company List</h3>
              <p>Track recruiters, open roles, and interview rounds from one place.</p>
            </div>
          </section>
        );
      case 'placements':
        return (
          <section className="view-panel">
            <h2>Placements</h2>
            <p>Monitor placement offers, accepted candidates, and reports.</p>
            <div className="info-card">
              <h3>Placement Report</h3>
              <p>See placement status by student, company, and department.</p>
            </div>
          </section>
        );
      case 'reports':
        return (
          <section className="view-panel">
            <h2>Reports</h2>
            <p>Generate summary reports for students, companies, and placements.</p>
          </section>
        );
      case 'register':
        return <RegisterPage onSuccess={() => setActiveView('dashboard')} />;
      case 'login':
        return <LoginPage onRegisterClick={() => setActiveView('register')} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <h1 className="title">Placement Management System</h1>

      <Heading name="Shaik Nailo Rajak" year="2027" />

      <div className="main">
        <Sidebar onSelect={setActiveView} activeView={activeView} />

        <div className="content">
          {activeView !== 'register' && (
            <div className="action-bar">
              <Button text="Add Student" onClick={() => setActiveView('students')} />
              <Button text="View Companies" onClick={() => setActiveView('companies')} />
              <Button text="Placement Report" onClick={() => setActiveView('placements')} />
              <Button text="Register" onClick={() => setActiveView('register')} />
              <Button text="Login" onClick={() => setActiveView('login')} />
            </div>
          )}

          {renderView()}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;