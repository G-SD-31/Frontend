import { useNavigate, Navigate } from 'react-router';
import { useAuth } from '@/context/AuthContext';

const SignIn = () => {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn();
    navigate('/');
  };

  if (user) {
    return <Navigate to='/' />;
  }

  return (
    <div className='card w-96 bg-base-100 shadow-xl mx-auto mt-10'>
      <form className='card-body' onSubmit={handleSubmit}>
        <h2 className='card-title'>Anmelden</h2>

        <label className='input input-bordered flex items-center gap-2'>
          <input type='email' className='grow' placeholder='E-Mail' />
        </label>

        <label className='input input-bordered flex items-center gap-2'>
          <input type='password' className='grow' placeholder='Passwort' />
        </label>

        <div className='card-actions justify-end'>
          <button type='submit' className='btn btn-primary'>
            Anmelden
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignIn;
