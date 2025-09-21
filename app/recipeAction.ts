'use server';

import OpenAI from 'openai';
import { zodTextFormat } from 'openai/helpers/zod';
import { z } from 'zod';

const openai = new OpenAI();

const ingredientsSchema = z.object({
	recipeName: z.string().describe('the name of the recipe'),
	ingredientAmount: z.number().describe('the amount of the ingredient'),
	ingredientUnit: z
		.string()
		.describe('the unit of the ingredient in the metric system'),
	message: z.string().describe('the message from the chef'),
});

export async function getRecipe(query: string) {
	const response = await openai.responses.parse({
		model: 'gpt-4o',
		input: [
			{
				role: 'system',
				content:
					'you are a sous chef that gets ingredients based on a query',
			},
			{
				role: 'user',
				content: query,
			},
		],
		text: {
			format: zodTextFormat(ingredientsSchema, 'ingredients'),
		},
	});

	const ingredients = response.output_parsed;

	return ingredients;
}
