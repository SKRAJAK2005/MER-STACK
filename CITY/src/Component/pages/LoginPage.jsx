import Login from '../Pages2/login';

function LoginPage({ onRegisterClick }) {
  return (
    <section className="login-page-section">
      <Login onRegisterClick={onRegisterClick} />
    </section>
  );
}

export default LoginPage;
