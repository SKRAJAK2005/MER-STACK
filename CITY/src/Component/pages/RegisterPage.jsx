import Register from '../Pages2/register';

function RegisterPage({ onSuccess }){
  return (
    <section className="register-page-section">
      <Register onSuccess={onSuccess} />
    </section>
  )
}

export default RegisterPage;
