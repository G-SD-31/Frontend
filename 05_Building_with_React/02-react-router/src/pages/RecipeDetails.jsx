import { useParams } from 'react-router';
import { useEffect, useState } from 'react';

const RecipeDetails = () => {
  const [recipe, setRecipe] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRecipe(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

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
