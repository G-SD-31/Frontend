import { Link, NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { user, signOut } = useAuth();

  return (
    <div className='navbar bg-base-100 shadow-sm flex justify-between'>
      <Link to='/'>Overcooked</Link>
      <ul className='menu menu-horizontal items-center'>
        <li>
          <NavLink
            to='/create'
            className={({ isActive }) => (isActive ? 'bg-slate-600' : '')}
          >
            Neues Rezept
          </NavLink>
        </li>
        <li>
          {user ? (
            <button className='btn btn-error' onClick={signOut}>
              Abmelden
            </button>
          ) : (
            <Link to='/login' className='btn btn-primary'>
              Anmelden
            </Link>
          )}
        </li>
      </ul>
    </div>
  );
};

export default NavBar;
