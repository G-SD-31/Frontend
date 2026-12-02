import { useBooking } from '../../contexts/BookingContext.jsx';
import { useTheme } from '../../contexts/ThemeContext.jsx';

const DestinationCard = ({ title, image, text, slug }) => {
  // Daten direkt aus den Contexts holen – keine Props von Home oder MainLayout nötig.
  const { theme } = useTheme();
  const { addDestination, removeDestination, bookingDestinations } = useBooking();

  const isBooked = bookingDestinations.includes(slug);

  return (
    <div data-theme={theme} className='card bg-base-100 shadow-md'>
      <figure>
        <img src={image} alt={title} className='h-48 w-full object-cover' />
      </figure>
      <div className='card-body'>
        <a href={`/destinations/${slug}`}>
          <h2 className='card-title text-lg font-semibold hover:text-primary'>{title}</h2>
        </a>
        <p>{text}</p>

        <div className='card-actions justify-end'>
          <button
            onClick={() => (isBooked ? removeDestination(slug) : addDestination(slug))}
            type='button'
            className={` btn ${isBooked ? 'btn-error' : 'btn-primary'} `}
          >
            {isBooked ? 'Unbook' : 'Book now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
