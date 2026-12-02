const CreateRecipe = () => {
  return (
    <div className="card w-96 bg-base-100 shadow-xl mx-auto mt-10">
      <form className="card-body">
        <h2 className="card-title">Create Recipe</h2>

        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Recipe title"
        />

        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Image URL"
        />

        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Ingredients (one per line)"
        />

        <textarea
          className="textarea textarea-bordered w-full"
          placeholder="Instructions"
        />

        <div className="card-actions justify-end">
          <button type="submit" className="btn btn-primary">
            Create Recipe
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateRecipe;
