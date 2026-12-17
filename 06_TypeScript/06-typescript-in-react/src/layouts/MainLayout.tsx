import { Outlet } from 'react-router';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const MainLayout = () => {
  return (
    <>
      <NavBar />
      <main className='flex-1'>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
