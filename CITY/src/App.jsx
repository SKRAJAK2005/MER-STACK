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
          <section className="view-panel">
            <h2>Add Student</h2>
            <p>Use this area to add new student records and placement details.</p>
            <div className="info-card">
              <h3>Student Form</h3>
              <p>Name, branch, email, and current placement status can be managed here.</p>
            </div>
          </section>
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