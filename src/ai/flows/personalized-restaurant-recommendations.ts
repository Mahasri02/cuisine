'use server';
/**
 * @fileOverview Personalized restaurant recommendations flow using user order history,
 * restaurant ratings, and current trending cuisines.
 *
 * - personalizedRestaurantRecommendations - A function that generates personalized restaurant recommendations.
 * - PersonalizedRestaurantRecommendationsInput - The input type for the personalizedRestaurantRecommendations function.
 * - PersonalizedRestaurantRecommendationsOutput - The return type for the personalizedRestaurantRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRestaurantRecommendationsInputSchema = z.object({
  userOrderHistory: z
    .string()
    .describe('A list of the user\'s past orders, including restaurant names and dishes.'),
  restaurantRatings: z
    .string()
    .describe('A list of restaurant ratings provided by the user.'),
  trendingCuisines: z
    .string()
    .describe('A list of current trending cuisines in the user\'s area.'),
});
export type PersonalizedRestaurantRecommendationsInput = z.infer<
  typeof PersonalizedRestaurantRecommendationsInputSchema
>;

const PersonalizedRestaurantRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('A list of personalized restaurant recommendations.'),
});
export type PersonalizedRestaurantRecommendationsOutput = z.infer<
  typeof PersonalizedRestaurantRecommendationsOutputSchema
>;

export async function personalizedRestaurantRecommendations(
  input: PersonalizedRestaurantRecommendationsInput
): Promise<PersonalizedRestaurantRecommendationsOutput> {
  return personalizedRestaurantRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRestaurantRecommendationsPrompt',
  input: {schema: PersonalizedRestaurantRecommendationsInputSchema},
  output: {schema: PersonalizedRestaurantRecommendationsOutputSchema},
  prompt: `You are a restaurant recommendation expert. Based on the user\'s order history, restaurant ratings, and current trending cuisines, provide personalized restaurant recommendations.\n\nUser Order History: {{{userOrderHistory}}}\nRestaurant Ratings: {{{restaurantRatings}}}\nTrending Cuisines: {{{trendingCuisines}}}\n\nRecommendations:`,
});

const personalizedRestaurantRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRestaurantRecommendationsFlow',
    inputSchema: PersonalizedRestaurantRecommendationsInputSchema,
    outputSchema: PersonalizedRestaurantRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
