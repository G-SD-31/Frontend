import { useEffect, useState } from 'react';
import Home from '../pages/Home.jsx';
import { Footer, NavBar } from '../components/index.js';
import ThemeContextProvider from '../contexts/ThemeContext.jsx';

const MainLayout = () => {
  const [destinations, setDestinations] = useState(null);

  useEffect(() => {
    fetch('/travel.json')
      .then((res) => res.json())
      .then((data) => setDestinations(data));
  }, []);

  return (
    <div className='flex flex-col min-h-screen'>
      {/* Nur NavBar und main liegen im Provider und können useTheme() nutzen – der Footer nicht. */}
      <ThemeContextProvider>
        <NavBar />
        <main className='container mx-auto px-4 py-8 mb-auto'>
          {destinations ? (
            <Home destinations={destinations} />
          ) : (
            <span className='loading loading-dots loading-xl'></span>
          )}
        </main>
      </ThemeContextProvider>
      <Footer />
    </div>
  );
};

export default MainLayout;
