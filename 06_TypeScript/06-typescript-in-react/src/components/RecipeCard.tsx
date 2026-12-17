import { Link } from 'react-router';
import type { Recipe } from '@/types';

type RecipeCardProps = {
  recipe: Pick<Recipe, 'id' | 'name' | 'difficulty' | 'rating' | 'image'>;
  variant?: 'full' | 'compact';
};

const RecipeCard = ({
  recipe: { id, name, difficulty, rating, image },
  variant = 'full',
}: RecipeCardProps) => {
  return (
    <Link to={`recipes/${id}`}>
      <div className='card bg-base-100 w-80 shadow-sm'>
        <figure>
          <img src={image} alt={name} />
        </figure>
        <div className='card-body'>
          <h2 className='card-title'>{name}</h2>
          <div className='card-actions justify-end'>
            <div className='badge badge-outline'>{difficulty}</div>
            {variant === 'full' && (
              <div className='badge badge-outline'>{rating}</div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
