import FilteredMovieList from '@/components/movies/FilteredMovieList';
import { getMovies, getUserData } from '@/lib/firebase';
import type { Movie } from '@/lib/types';
import { redirect } from 'next/navigation';

// This is a protected route. In a real app, you'd use a middleware or session check.
// For this mock, we'll check for a mock user.
async function getWatchlistMovies(): Promise<Movie[]> {
  const user = await getUserData('test-user-123'); // Mocking getting the current user
  if (!user) {
    // Not logged in, redirect to login page
    redirect('/login');
  }

  if (!user.watchlist || user.watchlist.length === 0) {
    return [];
  }

  const allMovies = await getMovies();
  const watchlistMovies = allMovies.filter(movie => user.watchlist!.includes(movie.id));
  
  return watchlistMovies;
}

export default async function WatchlistPage() {
  const movies = await getWatchlistMovies();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">My Watchlist</h1>
      {movies.length > 0 ? (
        <FilteredMovieList movies={movies} />
      ) : (
        <p className="text-muted-foreground">Your watchlist is empty. Add some movies!</p>
      )}
    </div>
  );
}
