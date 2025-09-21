import { getRecipe } from './recipeAction';

export default async function Home() {
	const recipe = await getRecipe('recipe for lasagna for meat lovers');

	return (
		<div className='font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20'>
			<h1>Ingredients</h1>
			<ul>
				<li key={recipe?.recipeName}>
					{recipe?.recipeName}
					{recipe?.ingredientAmount}
					{recipe?.ingredientUnit}
					{recipe?.message}
				</li>
			</ul>
		</div>
	);
}
