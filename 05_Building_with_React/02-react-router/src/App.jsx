import { BrowserRouter, Routes, Route } from 'react-router';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './components/Home';
import Contact from './components/Contact';
import SignIn from './components/SignIn';
import CreateRecipe from './components/CreateRecipe';
import RecipeDetails from './components/RecipeDetails';
import NotFound from './components/NotFound';

const App = () => {
  return (
    <BrowserRouter>
      <div className='flex flex-col min-h-screen'>
        <NavBar />
        <main className='flex-1'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<SignIn />} />
            <Route path='/create' element={<CreateRecipe />} />
            <Route path='/recipes/:id' element={<RecipeDetails />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
