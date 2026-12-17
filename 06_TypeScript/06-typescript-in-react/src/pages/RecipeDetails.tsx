import { useParams } from 'react-router';
import { useEffect, useState } from 'react';
import type { Recipe } from '@/types';

const RecipeDetails = () => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const { id } = useParams();

  useEffect(() => {
    const controller = new AbortController();
    setRecipe(null);
    setErrorMessage('');

    const fetchRecipe = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/recipes/${id}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error('Rezept konnte nicht geladen werden.');
        }
        const data: Recipe = await response.json();
        if (!controller.signal.aborted) {
          setRecipe(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setErrorMessage('Rezept konnte nicht geladen werden.');
        }
      }
    };

    fetchRecipe();
    return () => controller.abort();
  }, [id]);

  if (errorMessage) {
    return <p role='alert'>{errorMessage}</p>;
  }

  if (!recipe) {
    return <h2>Loading....</h2>;
  }

  return (
    <div>
      <h1>{recipe.name}</h1>
      <img src={recipe.image} alt='' />
      <ul>
        {recipe.instructions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeDetails;
