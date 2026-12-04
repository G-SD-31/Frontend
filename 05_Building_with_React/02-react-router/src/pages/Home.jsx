import { useState, useEffect } from 'react';
import RecipeCard from '@/components/RecipeCard';
import { useAuth } from '@/context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipes = async () => {
      try {
        const response = await fetch('https://dummyjson.com/recipes', {
          signal: controller.signal,
        });
        const data = await response.json();
        setRecipes(data.recipes);
      } catch (error) {
        if (error.name === 'AbortError') {
          console.log('Fetch anfrage wurde abgebrochen');
        }
      }
    };

    fetchRecipes();

    return () => {
      controller.abort();
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const suche = event.target.suche.value;

    try {
      const response = await fetch(
        `https://dummyjson.com/recipes/search?q=${encodeURIComponent(suche)}`,
      );
      const data = await response.json();
      setRecipes(data.recipes);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className='flex-1'>
      <h1 className='text-3xl text-neutral-content font-bold text-center'>
        Willkommen bei Overcooked {user && user.name}!
      </h1>
      <form onSubmit={handleSubmit}>
        <input type='text' className='input m-2' name='suche' />
        <button className='btn btn-primary'>Suchen</button>
      </form>
      {recipes.map((recipe) => {
        return <RecipeCard key={recipe.id} recipe={recipe} />;
      })}
    </main>
  );
};

export default Home;
