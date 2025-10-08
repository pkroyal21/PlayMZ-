'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized movie recommendations.
 *
 * - recommendMovies - A function that takes user viewing history and preferences as input and returns a list of recommended movies.
 * - RecommendMoviesInput - The input type for the recommendMovies function.
 * - RecommendMoviesOutput - The return type for the recommendMovies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendMoviesInputSchema = z.object({
  viewingHistory: z
    .array(z.string())
    .describe('An array of movie titles the user has previously watched.'),
  preferences: z
    .string()
    .describe('A string describing the user\u2019s movie preferences (e.g., genres, actors, directors).'),
});
export type RecommendMoviesInput = z.infer<typeof RecommendMoviesInputSchema>;

const RecommendMoviesOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of movie titles recommended to the user.'),
});
export type RecommendMoviesOutput = z.infer<typeof RecommendMoviesOutputSchema>;

export async function recommendMovies(input: RecommendMoviesInput): Promise<RecommendMoviesOutput> {
  return recommendMoviesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendMoviesPrompt',
  input: {schema: RecommendMoviesInputSchema},
  output: {schema: RecommendMoviesOutputSchema},
  prompt: `You are a movie recommendation expert. Given a user's viewing history and preferences, you will recommend movies they are likely to enjoy.

Viewing History: {{viewingHistory}}
Preferences: {{preferences}}

Please provide a list of movie recommendations based on this information.`,
});

const recommendMoviesFlow = ai.defineFlow(
  {
    name: 'recommendMoviesFlow',
    inputSchema: RecommendMoviesInputSchema,
    outputSchema: RecommendMoviesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
