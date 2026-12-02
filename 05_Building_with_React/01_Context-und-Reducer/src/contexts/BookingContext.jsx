import { createContext, useContext, useReducer } from 'react';

// Der Startzustand für useReducer: Alle zusammengehörigen Buchungsdaten in einem Objekt.
const initialState = {
  count: 0,
  destinations: [],
  premium: false,
};

// REDUCER: Eine reine Funktion (state, action) => neuer State.
// Sie sammelt ALLE erlaubten Zustandsänderungen an einem Ort.
// Wichtig: Den alten State nie verändern, sondern immer ein NEUES Objekt zurückgeben,
// sonst erkennt React die Änderung nicht und rendert nicht neu.
function reducer(state, action) {
  // action.type sagt, WAS passieren soll; action.payload liefert die nötigen Daten.
  switch (action.type) {
    case 'add_destination': {
      // Neues Array per Spread statt push() – so bleibt der alte State unverändert.
      const destinations = [...state.destinations, action.payload];
      const newCount = state.count + 1;

      // Abgeleiteter Wert: Ab mehr als 5 Buchungen wird man Premium-Kunde.
      const isPremium = newCount > 5;

      // Kopie des alten States, nur die geänderten Felder werden überschrieben.
      const newState = { ...state, destinations: destinations, count: newCount, premium: isPremium };

      return newState;
    }
    case 'remove_destination': {
      // Flache Kopie anlegen; filter() erzeugt ohnehin ein neues Array.
      const newState = { ...state };
      newState.destinations = newState.destinations.filter((des) => des !== action.payload);
      // Zähler nur verringern, wenn wirklich etwas entfernt wurde.
      if (state.destinations.length > newState.destinations.length) newState.count--;
      newState.premium = newState.count > 5;

      return newState;
    }

    // Platzhalter für weitere Actions.
    case '...': {
      return state;
    }

    // Unbekannte Action → lauter Fehler statt stillem Bug (z. B. bei Tippfehlern im type).
    default:
      throw new Error(`Unknown action: ${JSON.stringify(action)}`);
  }
}

const BookingContext = createContext();

export default function BookingContextProvider({ children }) {
  // useReducer(reducer, initialState) liefert:
  // - state: den aktuellen Zustand
  // - dispatch: eine Funktion, mit der wir Actions an den Reducer "abschicken"
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hilfsfunktionen: Komponenten müssen die Action-Objekte nicht selbst kennen,
  // sie rufen einfach addDestination(slug) auf.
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
    // Context + Reducer kombiniert: Der Reducer verwaltet den State,
    // der Context verteilt State und Funktionen an alle Kinder.
    <BookingContext value={{ addDestination, removeDestination, bookingCount, bookingDestinations }}>
      {children}
    </BookingContext>
  );
}

// Custom Hook: Liest den BookingContext und prüft, ob ein Provider vorhanden ist.
export function useBooking() {
  const ctx = useContext(BookingContext);

  if (!ctx) throw new Error('must be used within the BookingContextProvider');

  return ctx;
}
