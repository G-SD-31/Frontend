import { useState, useEffect, useRef } from 'react';
import type { SubmitEvent, ChangeEvent } from 'react';
import type { Recipe } from '@/types';
import RecipeCard from '@/components/RecipeCard';
import { useAuth } from '@/context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [draft, setDraft] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const fetchRecipes = async () => {
      const endpoint = search
        ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(search)}`
        : 'https://dummyjson.com/recipes';

      try {
        const response = await fetch(endpoint, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error('Rezepte konnten nicht geladen werden.');
        }
        const data: { recipes: Recipe[] } = await response.json();
        if (!controller.signal.aborted) {
          setRecipes(data.recipes);
          setErrorMessage('');
        }
      } catch {
        if (!controller.signal.aborted) {
          setErrorMessage('Rezepte konnten nicht geladen werden.');
        }
      }
    };

    fetchRecipes();

    return () => {
      controller.abort();
    };
  }, [search]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.currentTarget.value);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    // const formData = new FormData(event.currentTarget);
    // const query = formData.get('suche');
    // if (typeof query === 'string') {
    //   setSearch(query.trim());
    // }
    setSearch(draft.trim());
  };

  return (
    <section>
      <h1 className='text-3xl text-neutral-content font-bold text-center'>
        Willkommen bei Overcooked {user && user.name}!
      </h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor='recipe-search'>Rezept suchen</label>
        <input
          id='recipe-search'
          type='text'
          className='input m-2'
          name='suche'
          value={draft}
          onChange={handleChange}
          ref={searchInput}
        />
        <button type='submit' className='btn btn-primary'>
          Suchen
        </button>
        <button
          type='button'
          className='btn btn-secondary'
          onClick={() => searchInput.current?.focus()}
        >
          Suchfeld fokussieren
        </button>
      </form>
      {errorMessage && <p role='alert'>{errorMessage}</p>}
      {recipes.map((recipe) => {
        return <RecipeCard key={recipe.id} recipe={recipe} />;
      })}
    </section>
  );
};

export default Home;
