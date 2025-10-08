'use server';

import { revalidatePath } from 'next/cache';
import { getUserData, updateUserWatchlist } from './firebase';
import { recommendMovies } from '@/ai/flows/personalized-recommendations';

export async function toggleWatchlistAction(userId: string, movieId: string) {
  try {
    const user = await getUserData(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const watchlist = user.watchlist || [];
    const movieIndex = watchlist.indexOf(movieId);

    if (movieIndex > -1) {
      watchlist.splice(movieIndex, 1);
    } else {
      watchlist.push(movieId);
    }

    await updateUserWatchlist(userId, watchlist);

    revalidatePath('/watchlist');
    revalidatePath(`/movie/${movieId}`);

    return { success: true, watchlist };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
}

export async function getRecommendationsAction(userId: string, preferences: string) {
    try {
        const user = await getUserData(userId);
        if (!user) {
            return { success: false, error: 'User not found' };
        }

        const viewingHistory = user.viewingHistory || [];
        if (viewingHistory.length === 0 && preferences.trim() === '') {
             return { success: false, error: 'Please provide some preferences or watch some movies first.' };
        }
        
        const recommendations = await recommendMovies({
            viewingHistory,
            preferences
        });

        return { success: true, data: recommendations.recommendations };
    } catch(error) {
        return { success: false, error: (error as Error).message };
    }
}
