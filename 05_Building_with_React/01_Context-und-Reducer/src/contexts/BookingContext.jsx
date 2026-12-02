import { createContext, useContext, useReducer } from 'react';

const initialState = {
  count: 0,
  destinations: [],
  premium: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'add_destination': {
      const destinations = [...state.destinations, action.payload];
      const newCount = state.count + 1;

      const isPremium = newCount > 5;

      const newState = { ...state, destinations: destinations, count: newCount, premium: isPremium };

      return newState;
    }
    case 'remove_destination': {
      const newState = { ...state };
      newState.destinations = newState.destinations.filter((des) => des !== action.payload);
      if (state.destinations.length > newState.destinations.length) newState.count--;
      newState.premium = newState.count > 5;

      return newState;
    }

    case '...': {
      return state;
    }

    default:
      throw new Error(`Unknown action: ${JSON.stringify(action)}`);
  }
}

const BookingContext = createContext();

export default function BookingContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  function addDestination(dest) {
    dispatch({ type: 'add_destination', payload: dest });
  }
  function removeDestination(dest) {
    dispatch({ type: 'remove_destination', payload: dest });
  }

  const bookingCount = state.count;
  const bookingDestinations = state.destinations;
  console.log(state);
  return (
    <BookingContext value={{ addDestination, removeDestination, bookingCount, bookingDestinations }}>
      {children}
    </BookingContext>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);

  if (!ctx) throw new Error('must be used within the BookingContextProvider');

  return ctx;
}
