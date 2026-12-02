import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
// import ThemeContextProvider from './contexts/ThemeContext.jsx';
import BookingContextProvider from './contexts/BookingContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Provider ganz außen: Die ganze App kann per useBooking() auf die Buchungen zugreifen. */}
    {/* Der ThemeContextProvider sitzt stattdessen in MainLayout – Provider können auf jeder Ebene stehen. */}
    <BookingContextProvider>
      {/* <ThemeContextProvider> */}
      <App />
      {/* </ThemeContextProvider> */}
    </BookingContextProvider>
  </StrictMode>,
);
