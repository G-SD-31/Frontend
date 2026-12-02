import { useBooking } from '../../contexts/BookingContext.jsx';
import { useTheme } from '../../contexts/ThemeContext.jsx';

const NavBar = () => {
  // Die NavBar ändert das Theme (setTheme), die DestinationCards lesen es –
  // beide teilen sich denselben State über den Context.
  const { setTheme } = useTheme();
  const { bookingCount } = useBooking();

  return (
    <div className='navbar bg-base-100 shadow-sm'>
      <div className='flex-1'>
        <div className='indicator'>
          {bookingCount > 0 && <span className='indicator-item badge badge-info'>{bookingCount}</span>}
          <a className='btn btn-ghost text-xl' href='/'>
            Travel Agency
          </a>
        </div>

        <select className='select' onChange={(e) => setTheme(e.target.value)}>
          <option value='cyberpunk'>Cyberpunk</option>
          <option value='sunset'>Sunset</option>
          <option value='halloween'>Halloween</option>
        </select>
      </div>
      <nav className='flex-none'>
        <ul className='menu menu-horizontal px-1'>
          <li>
            <a href='/'>Home</a>
          </li>
          <li>
            <a href='/about'>About</a>
          </li>
          <li>
            <a href='/destinations'>Destinations</a>
          </li>
          <li>
            <a href='/contact'>Contact</a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
