import { BrowserRouter, Routes, Route } from 'react-router';
import { Home, CreateRecipe, SignIn, NotFound, RecipeDetails } from '@/pages';
import { MainLayout, ProtectedLayout } from '@/layouts';

const App = () => {
  return (
    <BrowserRouter>
      <div className='flex flex-col min-h-screen'>
        <Routes>
          <Route path='/' element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path='/login' element={<SignIn />} />
            <Route path='/create' element={<ProtectedLayout />}>
              <Route index element={<CreateRecipe />} />
            </Route>
            <Route path='/recipes/:id' element={<RecipeDetails />} />
            <Route path='*' element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
